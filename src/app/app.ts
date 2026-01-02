import { Component, inject } from '@angular/core';
import { Timeline } from './components/timeline/timeline';
import { DataService } from './services/data.service';
import { WorkCenterDocument, WorkOrderDocument } from './models/models';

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

  handleOrderSave(updatedOrder: WorkOrderDocument) {
    if (updatedOrder.docId === 'new-draft') {
      const newOrder: WorkOrderDocument = {
        ...updatedOrder,
        docId: `wo-${Date.now()}`
      };

      this.workOrderDocuments = [...this.workOrderDocuments, newOrder];
    } 
    else {
      this.workOrderDocuments = this.workOrderDocuments.map(order => 
        order.docId === updatedOrder.docId ? updatedOrder : order
      );
    }
  }
}