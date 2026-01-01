import { WorkCenterDocument, WorkOrderDocument } from './models/models';

import { Component, inject, signal } from '@angular/core';
import { Timeline } from './components/timeline/timeline';
import { DataService } from './services/data.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [Timeline],
  providers: [DataService],
})
export class App {
  private dataService = inject(DataService);

  workCenterDocuments: WorkCenterDocument[] = [];
  workOrderDocuments: WorkOrderDocument[] = [];

  ngOnInit() {
    this.dataService.getWorkCenters().subscribe((data) => {
      this.workCenterDocuments = data;
    });

    this.dataService.getWorkOrders().subscribe((data) => {
      this.workOrderDocuments = data;
    });
  }
}
