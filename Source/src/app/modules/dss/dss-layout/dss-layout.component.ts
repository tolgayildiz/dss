import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import notify from 'devextreme/ui/notify';
import { IDss } from './dss-layout.interface';
import { DxButtonTypes } from 'devextreme-angular/ui/button';
import { exportDataGrid } from 'devextreme/excel_exporter';
import { Workbook } from 'exceljs';
import { saveAs } from 'file-saver-es';

@Component({
  selector: 'app-dss-layout',
  templateUrl: './dss-layout.component.html',
  styleUrls: ['./dss-layout.component.scss']
})
export class DssLayoutComponent implements OnInit{

  //#region Variables

  dssName: string = '';
  dssDetail: string = '';
  dssText: string = '';

  module: string = this.route.snapshot.params.module;
  detailId: string = this.route.snapshot.params.detailId;

  infoClass: string = 'green-tab';
  paramClass: string = 'default-tab';
  dataClass: string = 'default-tab';
  valueClass: string = 'default-tab';
  modelClass: string = 'default-tab';

  selectedTabNumber: number = 0;

  dssData: IDss = { name: '', dataTitle: '', params: [], datas: [], values: [] };

  dssGridData: any[] = [];
  dssGridColumns: string[] = ['Kriterler', 'Ağırlıklar'];

  dssChartData: any[] = [];
  dssResultData: any[] = [];
  dssTotals: number[] = [];

  addParamButtonOptions: DxButtonTypes.Properties = {
    icon: 'add',
    text: 'Ekle',
    type: 'danger',
    onClick: () => {
      this.dssData.params.push({ id: this.dssData.params.length + 1, name: '', value: 0, rate: 0 });
    },
  };

  calcParamButtonOptions: DxButtonTypes.Properties = {
    icon: 'runner',
    text: 'Hesapla',
    type: 'default',
    onClick: () => {
      this.calcParamRate();
    },
  };

  addDataButtonOptions: DxButtonTypes.Properties = {
    icon: 'add',
    text: 'Ekle',
    type: 'danger',
    onClick: () => {
      this.dssData.datas.push({ id: this.dssData.datas.length + 1, name: '' });
    },
  };

  disabledEditorOptions: Object = { "readOnly": true };

  //#endregion

  //#region Constructors

  constructor(
    public route: ActivatedRoute,
    private router: Router
  ) {
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      // Handle navigation within the same component
      //console.log('Navigation within the same component detected.', params);

      this.module = this.route.snapshot.params.module;
      this.detailId = this.route.snapshot.params.detailId;

      if (this.module === 'smart') {
        this.dssName = 'Smart ';
        this.dssDetail = 'SMART (Simple Multi-Attribute Rating Technique)';
        this.dssText = 'SMART, karar vericinin belirli kriterlere göre alternatifler arasında en uygun olanı seçmesine yardımcı olur. ' +
          'Alternatiflerin her biri, belirli bir kriterin ideal ve en kötü durumlarına göre değerlendirilir. ';

        this.fillDemoData();
        this.generateGridDataForSmart();
      } else 
      {
        this.dssName = 'Topsis ';
        this.dssDetail = 'TOPSIS (Technique for Order Preference by Similarity to Ideal Solution)';
        this.dssText = 'TOPSIS, karar vericinin belirli kriterlere göre alternatifler arasında en uygun olanı seçmesine yardımcı olur. ' +
          'Alternatiflerin her biri, belirli bir kriterin ideal ve en kötü durumlarına göre değerlendirilir. ';
        this.fillDemoData();
        this.generateGridDataForTopsis();
      }

      this.navigateToTab('info');

      // Calculate Results when Method is changed
      //this.calcResult();

    });
  }

  ngAfterViewInit() {
    this.fillDemoData();
  }

  ngOnDestroy() {
  }

  //#endregion

  //#region Functions

  newButtonClick = () => {
    console.log('New Button clicked');
    notify(`Veriler Sıfırlandı.`);
    this.fillDemoData();
    this.navigateToTab('info');
  };

  openButtonClick = () => {
    console.log('Open Button clicked');
    //notify(`The Open button was clicked`);
    //document.querySelector('input').click();
  };

  saveButtonClick = () => {
    console.log('Save Button clicked');
    //notify(`The Save button was clicked`);
    console.log('DSS Data: ', this.dssData);
    console.log('Grid Data: ', this.dssGridData);
    console.log('Result Data: ', this.dssResultData);
  };

  navigateToTab = (tabName: string) => {
    //console.log('Navigating to tab: ', tabName);

    if (tabName === 'info') {
      this.changeTab(0);
    }
    else if (tabName === 'param') {
      this.changeTab(1);
    }
    else if (tabName === 'data') {
      this.changeTab(2);
    }
    else if (tabName === 'value') {
      this.changeTab(3);
    }
    else if (tabName === 'model') {
      this.calcResult();
      this.changeTab(4);
    }
  }

  changeTab = (tabNumber: number) => {
    this.selectedTabNumber = tabNumber;
    //console.log('Selected tab number: ', this.selectedTabNumber);

    this.infoClass = tabNumber == 0 ? 'green-tab' : 'default-tab';
    this.paramClass = tabNumber == 1 ? 'green-tab' : 'default-tab';
    this.dataClass = tabNumber == 2 ? 'green-tab' : 'default-tab';
    this.valueClass = tabNumber == 3 ? 'green-tab' : 'default-tab';
    this.modelClass = tabNumber == 4 ? 'green-tab' : 'default-tab';

    /*
    if (this.module) {
      this.generateGridDataForSmart();
    } else 
    {
      this.generateGridDataForTopsis();
    }
    */
  }

  handle(e){
    console.log('Change input file')
  }

  generateColors(color1: string, color2: string, numberOfColors: number): string[] {
    const generatedColors: string[] = [];
    const step = 1 / (numberOfColors - 1);
    const rgbColor1 = this.hexToRgb(color1);
    const rgbColor2 = this.hexToRgb(color2);
  
    for (let i = 0; i < numberOfColors; i++) {
      const r = Math.round(rgbColor1.r + (rgbColor2.r - rgbColor1.r) * i * step);
      const g = Math.round(rgbColor1.g + (rgbColor2.g - rgbColor1.g) * i * step);
      const b = Math.round(rgbColor1.b + (rgbColor2.b - rgbColor1.b) * i * step);
      generatedColors.push(this.rgbToHex(r, g, b));
    }
  
    return generatedColors;
  }

  hexToRgb(hex: string): { r: number, g: number, b: number } {
    hex = hex.replace(/^#?([a-f\d])([a-f\d])([a-f\d])$/i, (m, r, g, b) => '#' + r + r + g + g + b + b);
    const bigint = parseInt(hex.substring(1), 16);
    return { r: (bigint >> 16) & 255, g: (bigint >> 8) & 255, b: bigint & 255 };
  }

  rgbToHex(r: number, g: number, b: number): string {
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  //#endregion

  //#region Data Functions
  generateGridDataForSmart = () => {
    this.dssGridColumns = ['ID', 'Kriterler', 'Ağırlıklar'];
    // Add all dssData.datas[].names to dssGridColumns
    this.dssData.datas.forEach(data => {
      this.dssGridColumns.push(data.name);
    });

    // Calculate Params % Rate
    this.calcParamRate();

    // Generate dssGridData. Add colums from dssGridColumns, ID auto increment
    this.dssGridData = [];
    let id = 1;
    this.dssData.params.forEach(param => {
      let row = { ID: id, Kriterler: param.name, Ağırlıklar: param.rate };
      this.dssData.datas.forEach(data => {
        row[data.name] = '';
      });
      this.dssGridData.push(row);
      id++;
    });

    // Fill dssGridData with values where column names match data names and param names match Kriterler
    this.dssData.values.forEach(value => {
      let row = this.dssGridData.find(row => row.Kriterler === this.dssData.params.find(param => param.id === value.paramId).name);
      row[this.dssData.datas.find(data => data.id === value.dataId).name] = value.value;
    });
  }

  generateGridDataForTopsis = () => {
    this.dssGridColumns = ['ID', this.dssData.dataTitle];

    // Calculate Params % Rate
    this.calcParamRate();

    // Add all dssData.params[].rates and names to dssGridColumns like 'Fiyat (%10)'
    this.dssData.params.forEach(param => {
      this.dssGridColumns.push(param.name + ' (%' + param.rate + ')');
    });

    // Add dssData.datas[].names to this.dssData.dataTitle column in dssGridColumns as rows
    this.dssData.datas.forEach(data => {
      let row = { ID: data.id, [this.dssData.dataTitle]: data.name };
      this.dssData.params.forEach(param => {
        row[param.name + ' (%' + param.rate + ')'] = '';
      });
      this.dssGridData.push(row);
    });

    // add dssData.values[].values to dssGridData where match paramId = param.id and dataId = data.id
    this.dssData.values.forEach(value => {
      this.dssGridData.forEach(row => {
        if (row[this.dssData.dataTitle] === this.dssData.datas.find(data => data.id === value.dataId).name) {
          row[this.dssData.params.find(param => param.id === value.paramId).name + ' (%' + this.dssData.params.find(param => param.id === value.paramId).rate + ')'] = value.value;
        }
      });
    });
  }

  paramDataChanged = (e) => {
    this.calcParamRate();
  }
  
  onRowUpdated(e) {
    console.log(e);
    // Find paramId
    let paramId = this.dssData.params.find(param => param.name === e.data.Kriterler).id;

    var changedRow = e.data; // e.data = { ID: 1, Kriterler: 'Fiyat', Ağırlıklar: 0.111, 'GRC MAKİNA': 8, 'ALPFORM': 7, 'KASOTO': 6, 'FENMAK': 5, 'SOYLU KALIP': 9}
    var updated = false;
    // Find changed data and update dssData.values
    this.dssData.values.forEach(value => {
      if (value.paramId === paramId) {
        let dataName = this.dssData.datas.find(data => data.id === value.dataId).name;
        console.log('DataName: ', dataName, changedRow[dataName]);
        if (changedRow[dataName] !== '') {
          value.value = changedRow[dataName];
          updated = true;
        }
      }
    });

    console.log('ParamId: ', paramId, 'DataId: ', changedRow, 'Value: ');

    if (!updated) {
      this.dssData.values.push({ id: this.dssData.values.length + 1, paramId: paramId, dataId: 1, value: 0 });
    }


  }

  onCellPrepared(e) {
    //console.log(e);
    const generatedColors = this.generateColors('#69b34c', '#ff0000', this.dssData.datas.length);
    //console.log(generatedColors);

    var orderedTotals = this.dssTotals.sort((a, b) => b - a);
    //console.log('Ordered Total: ', orderedTotals);

    if (e.key === 'Skorlar') {
      e.cellElement.style.fontWeight = 'bold';
      e.cellElement.style.backgroundColor = '#a9a9a9';
      //console.log('Column: ', e.columnIndex);
      if (e.columnIndex > 1) {
        for (let i = 0; i < orderedTotals.length; i++) {
          if (e.value === orderedTotals[i]) {
            e.cellElement.style.backgroundColor = generatedColors[i];
          }
        }
      }

    }
    // Update detection. Find changed data and update dssData.values
    //let changedData = event.data;
  }

  calcParamRate = () => {
    if (this.module === 'smart') {
      // Calculate dssData.params[].rate from dssData.values[].value as total 1 like 0.112
      let total = 0;
      this.dssData.params.forEach(param => {
        total += param.value;
      });
      this.dssData.params.forEach(param => {
        // Calculate Rate and trim to 3 decimal places
        param.rate = Math.round(param.value / total * 1000) / 1000;
      });
    } else {
      // Calculate dssData.params[].rate from dssData.params[].value as total 100 
      let total = 0;
      this.dssData.params.forEach(param => {
        total += param.value;
      });
      this.dssData.params.forEach(param => {
        // Calculate Rate and trim to 3 decimal places
        param.rate = Math.round(param.value / total * 100) / 1;
      });
    }
  }

  calcResult = () => {
    if (this.module === 'smart') {
      this.calcSmart();
    } else {
      this.calcTopsis();
    }
  }

  calcSmart = () => {
    this.calcParamRate();

    this.dssResultData = [];
    this.dssTotals = [];

    this.dssResultData = this.deepCopy(this.dssGridData);

    // Calculate Buffer for each data from dssGridData.
    // Multiply Ağırlıklar with each data on cols and store in cols
    this.dssResultData.forEach(data => {
      //console.log(data);
      // Foreach all colums in data
      for (let i = 3; i < this.dssGridColumns.length; i++) {
        let colName = this.dssGridColumns[i];
        let colValue = data[colName];
        let colRate = this.dssData.params.find(param => param.name === data.Kriterler).rate;
        let buffer = colValue * colRate;
        data[colName] = Math.round(buffer * 1000) / 1000;
      }
    });

    // Calculate Column totals for each col and add subtotal row to end of dssResultData
    var totals = { ID: 'Skorlar', Kriterler: '', Ağırlıklar: '' };
    for (let i = 3; i < this.dssGridColumns.length; i++) {
      let colName = this.dssGridColumns[i];
      let total = 0;
      this.dssResultData.forEach(data => {
        total += data[colName];
      });
      totals[colName] = Math.round(total * 1000) / 1000;
      this.dssTotals.push(Math.round(total * 1000) / 1000);
    }
    this.dssResultData.push(totals);
  }

  calcTopsis = () => {
    this.calcParamRate();

    this.dssResultData = [];
    this.dssTotals = [];

    this.dssResultData = this.deepCopy(this.dssGridData);

    var paramTotals = [];

    // summ all sqeares of each param for normalization and square root for each param
    this.dssData.params.forEach(param => {
      let total = 0;
      this.dssResultData.forEach(data => {
        let colName = param.name + ' (%' + param.rate + ')';
        let value = data[colName];
        total += value * value;
      });
      paramTotals.push(Math.sqrt(total));
    });

    // dssResultData normalization
    this.dssResultData.forEach(data => {
      this.dssData.params.forEach(param => {
        let colName = param.name + ' (%' + param.rate + ')';
        let value = data[colName];
        data[colName] = (value / paramTotals[param.id - 1]) / 100;
      });
    }); 

    // Calculate Weighted Normalized Matrix
    this.dssResultData.forEach(data => {
      this.dssData.params.forEach(param => {
        let colName = param.name + ' (%' + param.rate + ')';
        let value = data[colName];
        data[colName] = (value * param.rate);
      });
    });

    // Calculate Ideal and Negative Ideal Solutions
    var idealSolution = [];
    var negativeIdealSolution = [];
    this.dssData.params.forEach(param => {
      let colName = param.name + ' (%' + param.rate + ')';
      let max = 0;
      let min = 1;
      this.dssResultData.forEach(data => {
        let value = data[colName];
        if (value > max) {
          max = value;
        }
        if (value < min) {
          min = value;
        }
      });
      idealSolution.push(max);
      negativeIdealSolution.push(min);
    });

    // Calculate Separation Measures
    var separationMeasures = [];
    this.dssResultData.forEach(data => {
      let sumIdeal = 0;
      let sumNegative = 0;
      this.dssData.params.forEach(param => {
        let colName = param.name + ' (%' + param.rate + ')';
        let value = data[colName];
        sumIdeal += Math.pow(value - idealSolution[param.id - 1], 2);
        sumNegative += Math.pow(value - negativeIdealSolution[param.id - 1], 2);
      });
      separationMeasures.push(Math.sqrt(sumIdeal) / (Math.sqrt(sumIdeal) + Math.sqrt(sumNegative)));
    });

    console.log('Ideal Solution: ', idealSolution);
    console.log('Negative Ideal Solution: ', negativeIdealSolution);
    console.log('Separation Measures: ', separationMeasures);

    // Calculate Closeness Coefficient
    var sum = 0;
    separationMeasures.forEach(value => {
      sum += value;
    });

    var closenessCoefficient = [];
    separationMeasures.forEach(value => {
      closenessCoefficient.push(sum / value);
    });

    console.log('Closeness Coefficient: ', closenessCoefficient);


  }
  //#endregion

  //#region Demo Data Functions
  fillDemoData = () => {

    if (this.module === 'smart') {

      this.dssData.name = 'Tedarikçi Seçimi';
      this.dssData.dataTitle = 'Tedarikçiler';

      this.dssData.params = [
        { id: 1, name: 'Fiyat', value: 11, rate: 0 }, 
        { id: 2, name: 'Proses', value: 10, rate: 0 }, 
        { id: 3, name: 'Tasarım', value: 14, rate: 0 }, 
        { id: 4, name: 'İşçilik', value: 25, rate: 0 }, 
        { id: 5, name: 'Termin Uyumu', value: 9, rate: 0 }
      ];

      this.dssData.datas = [ 
        { id: 1, name: 'GRC MAKİNA' }, 
        { id: 2, name: 'ALPFORM' }, 
        { id: 3, name: 'KASOTO' }, 
        { id: 4, name: 'FENMAK' }, 
        { id: 5, name: 'SOYLU KALIP' }
      ];

      this.dssData.values = [
        { id: 1, paramId: 1, dataId: 1, value: 8 }, 
        { id: 2, paramId: 1, dataId: 2, value: 7 }, 
        { id: 3, paramId: 1, dataId: 3, value: 6 }, 
        { id: 4, paramId: 1, dataId: 4, value: 5 }, 
        { id: 5, paramId: 1, dataId: 5, value: 9 },

        { id: 6, paramId: 2, dataId: 1, value: 7 }, 
        { id: 7, paramId: 2, dataId: 2, value: 9 }, 
        { id: 8, paramId: 2, dataId: 3, value: 6 }, 
        { id: 9, paramId: 2, dataId: 4, value: 7 }, 
        { id: 10, paramId: 2, dataId: 5, value: 6 }, 

        { id: 11, paramId: 3, dataId: 1, value: 8 }, 
        { id: 12, paramId: 3, dataId: 2, value: 8 }, 
        { id: 13, paramId: 3, dataId: 3, value: 4 }, 
        { id: 14, paramId: 3, dataId: 4, value: 7 }, 
        { id: 15, paramId: 3, dataId: 5, value: 4 },

        { id: 16, paramId: 4, dataId: 1, value: 7 }, 
        { id: 17, paramId: 4, dataId: 2, value: 8 }, 
        { id: 18, paramId: 4, dataId: 3, value: 5 }, 
        { id: 19, paramId: 4, dataId: 4, value: 6 },
        { id: 20, paramId: 4, dataId: 5, value: 5 },

        { id: 21, paramId: 5, dataId: 1, value: 6 }, 
        { id: 22, paramId: 5, dataId: 2, value: 9 }, 
        { id: 23, paramId: 5, dataId: 3, value: 7 }, 
        { id: 24, paramId: 5, dataId: 4, value: 8 }, 
        { id: 25, paramId: 5, dataId: 5, value: 8 } 
      ];

    } else {

      this.dssData.name = 'Aday Personel Seçimi';
      this.dssData.dataTitle = 'Adaylar';

      this.dssData.params = [
        { id: 1, name: 'İngilizce', value: 20, rate: 0 }, 
        { id: 2, name: 'Not Ort', value: 30, rate: 0 }, 
        { id: 3, name: 'Üniversite', value: 20, rate: 0 }, 
        { id: 4, name: 'Tavsiye', value: 10, rate: 0 }, 
        { id: 5, name: 'Mülakat', value: 20, rate: 0 }
      ];

      this.dssData.datas = [ 
        { id: 1, name: 'ALİ' }, 
        { id: 2, name: 'BAHA' }, 
        { id: 3, name: 'CAN' }, 
        { id: 4, name: 'DERYA' }, 
        { id: 5, name: 'EMEL' }, 
        { id: 6, name: 'FATMA' }
      ];

      this.dssData.values = [
        { id: 1, paramId: 1, dataId: 1, value: 69 }, 
        { id: 2, paramId: 1, dataId: 2, value: 59 }, 
        { id: 3, paramId: 1, dataId: 3, value: 60 }, 
        { id: 4, paramId: 1, dataId: 4, value: 62 }, 
        { id: 5, paramId: 1, dataId: 5, value: 70 }, 
        { id: 6, paramId: 1, dataId: 6, value: 65 },

        { id: 7, paramId: 2, dataId: 1, value: 3.1 }, 
        { id: 8, paramId: 2, dataId: 2, value: 3.9 }, 
        { id: 9, paramId: 2, dataId: 3, value: 3.6 }, 
        { id: 10, paramId: 2, dataId: 4, value: 3.8 }, 
        { id: 11, paramId: 2, dataId: 5, value: 2.8 },
        { id: 12, paramId: 2, dataId: 6, value: 4 }, 

        { id: 13, paramId: 3, dataId: 1, value: 9 }, 
        { id: 14, paramId: 3, dataId: 2, value: 7 }, 
        { id: 15, paramId: 3, dataId: 3, value: 8 }, 
        { id: 16, paramId: 3, dataId: 4, value: 7 }, 
        { id: 17, paramId: 3, dataId: 5, value: 10 }, 
        { id: 18, paramId: 3, dataId: 6, value: 9 },

        { id: 19, paramId: 4, dataId: 1, value: 7 }, 
        { id: 20, paramId: 4, dataId: 2, value: 6 }, 
        { id: 21, paramId: 4, dataId: 3, value: 8 }, 
        { id: 22, paramId: 4, dataId: 4, value: 10 },
        { id: 23, paramId: 4, dataId: 5, value: 6 },
        { id: 24, paramId: 4, dataId: 6, value: 8 },

        { id: 25, paramId: 5, dataId: 1, value: 4 }, 
        { id: 26, paramId: 5, dataId: 2, value: 10 }, 
        { id: 27, paramId: 5, dataId: 3, value: 7 }, 
        { id: 28, paramId: 5, dataId: 4, value: 6 }, 
        { id: 28, paramId: 5, dataId: 5, value: 6 },
        { id: 30, paramId: 5, dataId: 6, value: 8 } 
      ];

    }

  }
  //#endregion

  //#region Export Functions

  onExporting(e) {
    //console.log(e);
    const workbook = new Workbook();    
    const worksheet = workbook.addWorksheet('Report');
    const fileName = this.module + "-export.xlsx";
    exportDataGrid({
        component: e.component,
        worksheet: worksheet
    }).then(function() {
        workbook.xlsx.writeBuffer()
            .then(function(buffer: BlobPart) {
                saveAs(new Blob([buffer], { type: 'application/octet-stream' }), fileName);
            });
    });
  }

  //#endregion

  //#region Helpers

  deepCopy<T>(arr: T[]): T[] {
    return JSON.parse(JSON.stringify(arr));
  }

  //#endregion
}
