import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DssLayoutComponent } from './dss-layout/dss-layout.component';

import { DxTabsModule } from 'devextreme-angular/ui/tabs';
import { DxToolbarModule } from 'devextreme-angular/ui/toolbar';
import { DxButtonModule } from 'devextreme-angular/ui/button';
import { DxFormModule } from 'devextreme-angular/ui/form';
import { DxDataGridModule } from 'devextreme-angular/ui/data-grid';
import { DxPolarChartModule } from 'devextreme-angular/ui/polar-chart';

@NgModule({
  declarations: [
    DssLayoutComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild([
      {
        path: '',
        redirectTo: 'details',
        pathMatch: 'full'
      },
      {
        path: ':module/:detailId',
        component: DssLayoutComponent
      },
      {
        path: ':module',
        component: DssLayoutComponent
      },
      {
        path: '',
        component: DssLayoutComponent
      },
    ]),
    DxDataGridModule,
    DxPolarChartModule,
    DxTabsModule,
    DxToolbarModule,
    DxButtonModule,
    DxFormModule
  ]
})
export class DssModule { }
