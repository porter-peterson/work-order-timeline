import { Component, signal, input, computed, effect, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { WorkCenterDocument, WorkOrderDocument, WorkOrderStatus } from '../../models/models';
import { AddEditPanel } from '../add-edit-panel/add-edit-panel';

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [CommonModule, NgSelectModule, FormsModule, AddEditPanel],
  templateUrl: './timeline.html',
  styleUrls: ['./timeline.scss'],
})
export class Timeline {
  
  workCenters = input<WorkCenterDocument[]>([]);
  workOrders = input<WorkOrderDocument[]>([]);

  // 1. Output to notify Parent (App) when a save happens
  saveOrder = output<WorkOrderDocument>();

  timescales = ['Day', 'Week', 'Month'];
  viewMode = signal<string>('Day');
  timeColumns = signal<Date[]>([]);

  timelineRows = computed(() => {
    const centers = this.workCenters();
    const orders = this.workOrders();
    return centers.map((center) => ({
      center: center,
      orders: orders.filter((o) => o.data.workCenterId === center.docId),
    }));
  });

  constructor() {
    effect(() => {
      this.generateTimeline(this.viewMode(), this.workOrders());
    });
  }
  
  generateTimeline(mode: string, orders: WorkOrderDocument[]) {
    let start: Date;

    if (orders.length === 0) {
      const today = new Date();
      start = new Date(today.getFullYear(), today.getMonth(), 1);
    } else {
      const startDates = orders.map((o) => new Date(o.data.startDate).getTime());
      const minDate = Math.min(...startDates);
      start = new Date(minDate);
    }

    if (mode === 'Month') {
      start.setDate(1); 
    } else if (mode === 'Week') {
      const day = start.getDay(); 
      start.setDate(start.getDate() - day);
    } else if (mode === 'Day') {
      start.setDate(start.getDate() - 2);
    }

    const end = new Date(start);
    end.setFullYear(start.getFullYear() + 1);

    const newColumns: Date[] = [];
    const current = new Date(start);

    let safety = 0;
    while (current < end && safety < 400) {
      newColumns.push(new Date(current));

      if (mode === 'Day') {
        current.setDate(current.getDate() + 1);
      } else if (mode === 'Week') {
        current.setDate(current.getDate() + 7);
      } else if (mode === 'Month') {
        current.setMonth(current.getMonth() + 1);
      }
      safety++;
    }

    this.timeColumns.set(newColumns);
  }

  getColumnWidth(): number {
    switch (this.viewMode()) {
      case 'Month': return 150;
      case 'Week': return 120;
      default: return 60;
    }
  }

  getOrderStyles(order: WorkOrderDocument): any {
    const timelineStart = this.timeColumns()[0];
    if (!timelineStart) return {};

    const start = new Date(order.data.startDate).getTime();
    const end = new Date(order.data.endDate).getTime();
    const timelineStartMs = timelineStart.getTime();

    const oneDay = 1000 * 60 * 60 * 24;
    const daysFromStart = (start - timelineStartMs) / oneDay;
    const durationDays = (end - start) / oneDay + 1;

    let pxPerDay = 60;
    if (this.viewMode() === 'Week') {
      pxPerDay = 120 / 7; 
    } else if (this.viewMode() === 'Month') {
      pxPerDay = 150 / 30;
    }

    return {
      left: `${daysFromStart * pxPerDay}px`,
      width: `${durationDays * pxPerDay}px`,
      backgroundColor: this.getStatusColor(order.data.status),
      color: this.getStatusTextColor(order.data.status),
    };
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'complete': return '#d4f5d1';
      case 'in-progress': return '#e0e7ff';
      case 'blocked': return '#fee2e2';
      default: return '#f3f4f6';
    }
  }
  
  getStatusTextColor(status: string): string {
    switch (status) {
      case 'complete': return '#1f7a1f';
      case 'in-progress': return '#3730a3';
      case 'blocked': return '#991b1b';
      default: return '#374151';
    }
  }

  // --- SELECTION LOGIC ---

  selectedOrderId = signal<string | null>(null);
  selectedSlot = signal<{ centerId: string, date: Date } | null>(null); 

  onOrderClick(orderId: string) {
    this.selectedSlot.set(null); 
    this.selectedOrderId.set(orderId);
  }

  onCellClick(centerId: string, date: Date) { 
    this.selectedOrderId.set(null);
    this.selectedSlot.set({ centerId, date });
  }

  isSelected(orderId: string): boolean {
    return this.selectedOrderId() === orderId;
  }

  isSlotSelected(centerId: string, date: Date): boolean { 
    const s = this.selectedSlot();
    return s?.centerId === centerId && s?.date.getTime() === date.getTime();
  }

  getActiveOrderContext(): WorkOrderDocument | undefined {
    if (this.selectedOrderId()) {
      return this.workOrders().find((o) => o.docId === this.selectedOrderId());
    }

    const slot = this.selectedSlot();
    if (slot) {
      return {
        docId: 'new-draft',
        docType: 'workOrder',
        data: {
          name: 'New Work Order',
          workCenterId: slot.centerId,
          status: 'open' as WorkOrderStatus,
          startDate: slot.date.toISOString().split('T')[0], 
          endDate: slot.date.toISOString().split('T')[0],
        },
      };
    }
    return undefined;
  }
  
  clearSelection() {
    this.selectedOrderId.set(null);
    this.selectedSlot.set(null);
  }

  // 2. Correct Handler: Emits to parent instead of local update
  onPanelSave(updatedOrder: WorkOrderDocument) {
    this.saveOrder.emit(updatedOrder);
    this.clearSelection();
  }
}