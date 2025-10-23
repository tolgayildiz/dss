import * as exp from "constants";

export interface IDss {
    name: string;
    dataTitle: string;
    params: IDssParam[];
    datas: IDssData[];
    values: IDssValue[];
}

export interface IDssParam {
    id: number;
    name: string;
    value: number;
    rate: number;
}

export interface IDssData {
    id: number;
    name: string;
}

export interface IDssValue {
    id: number;
    paramId: number;
    dataId: number;
    value: number;
}