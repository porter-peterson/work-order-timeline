import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { WorkCenterDocument, WorkOrderDocument } from '../models/models';
import { WORK_CENTER_DOCUMENTS, WORK_ORDER_DOCUMENTS } from '../mock-data/mock-data';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  getWorkCenters(): Observable<WorkCenterDocument[]> {
    return of(WORK_CENTER_DOCUMENTS);
  }

  getWorkOrders(): Observable<WorkOrderDocument[]> {
    return of(WORK_ORDER_DOCUMENTS);
  }
}