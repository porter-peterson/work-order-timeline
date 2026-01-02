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

  // --- ADD THIS METHOD ---
  handleOrderSave(updatedOrder: WorkOrderDocument) {
    // 1. Check if this is a NEW order (Draft)
    if (updatedOrder.docId === 'new-draft') {
      // Create a real ID (Simple random string for demo)
      const newOrder: WorkOrderDocument = {
        ...updatedOrder,
        docId: `wo-${Date.now()}`
      };
      
      // Add to list (Spread syntax creates a new array reference!)
      this.workOrderDocuments = [...this.workOrderDocuments, newOrder];
    } 
    else {
      // 2. It's an existing order - Find and Update
      this.workOrderDocuments = this.workOrderDocuments.map(order => 
        order.docId === updatedOrder.docId ? updatedOrder : order
      );
    }
  }
}