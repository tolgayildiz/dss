import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, from } from 'rxjs';
import { DateTime } from 'luxon';
import {
  map,
  groupBy,
  mergeMap,
  toArray,
} from 'rxjs/operators';

const API_URL = '';

@Injectable()
export class DataService {
  constructor(private http: HttpClient) {}

}
