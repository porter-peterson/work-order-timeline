import { Component, signal, input, computed, effect, output, ViewChild, ElementRef } from '@angular/core';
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

  @ViewChild('scrollContainer') scrollContainer!: ElementRef;
  
  workCenters = input<WorkCenterDocument[]>([]);
  workOrders = input<WorkOrderDocument[]>([]);

  saveOrder = output<WorkOrderDocument>();

  timescales = ['Day', 'Week', 'Month'];
  viewMode = signal<string>('Day');
  timeColumns = signal<Date[]>([]);
  
  selectedOrderId = signal<string | null>(null);
  
  draftOrder = signal<WorkOrderDocument | null>(null); 

  // @upgrade: Implement and isToday flag for better highlighting of the current date.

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

  ngAfterViewInit() {
    this.scrollToToday();
  }
  
  // --- TIMELINE GENERATION (STRICT UTC) ---
  generateTimeline(mode: string, orders: WorkOrderDocument[]) {
    let start: Date;

    if (orders.length === 0) {
      const today = new Date();
      start = new Date(Date.UTC(today.getFullYear(), today.getMonth(), 1));
    } else {
      const startDates = orders.map((o) => this.parseDate(o.data.startDate).getTime());
      const minDate = Math.min(...startDates);
      start = new Date(minDate);
    }

    if (mode === 'Month') {
      start.setUTCDate(1); 
    } else if (mode === 'Week') {
      const day = start.getUTCDay(); 
      start.setUTCDate(start.getUTCDate() - day);
    } else if (mode === 'Day') {
      start.setUTCDate(start.getUTCDate() - 2);
    }

    const end = new Date(start);
    end.setUTCFullYear(start.getUTCFullYear() + 1);

    const newColumns: Date[] = [];
    const current = new Date(start);

    let safety = 0;
    while (current < end && safety < 400) {
      newColumns.push(new Date(current));

      if (mode === 'Day') {
        current.setUTCDate(current.getUTCDate() + 1);
      } else if (mode === 'Week') {
        current.setUTCDate(current.getUTCDate() + 7);
      } else if (mode === 'Month') {
        current.setUTCMonth(current.getUTCMonth() + 1);
      }
      safety++;
    }

    this.timeColumns.set(newColumns);
  }

  // SCROLL LOGIC: Begin with focus on current day/week/month ---
  // @upgrade: Fix the focus for the different view modes, week and month which aren't working properly yet.
  scrollToToday() {
    if (!this.scrollContainer || this.timeColumns().length === 0) return;

    const today = new Date();
    const todayTime = today.getTime();
    const startTime = this.timeColumns()[0].getTime();
    
 
    const msDiff = todayTime - startTime;
    if (msDiff < 0) return;

    const oneDay = 1000 * 60 * 60 * 24;
    const daysPassed = msDiff / oneDay;
    
    let scrollPixel = 0;
    const width = this.getColumnWidth();

    if (this.viewMode() === 'Day') {
      scrollPixel = daysPassed * width;
    } else if (this.viewMode() === 'Week') {
      scrollPixel = (daysPassed / 7) * width;
    } else if (this.viewMode() === 'Month') {
      scrollPixel = (daysPassed / 30) * width;
    }

    this.scrollContainer.nativeElement.scrollLeft = Math.max(0, scrollPixel - 100);
  }

  getColumnWidth(): number {
    switch (this.viewMode()) {
      case 'Month': return 150;
      case 'Week': return 120;
      default: return 60;
    }
  }

  // --- RENDERING HELPERS ---
  // @upgrade: Optimize the rendering styles to match pixel for pixel with the mockups.
  // @upgrade: Move Work Order documents to their own component and add the three dot and better styling for each work order object.
  //           This will drastically improve maintainability, readability, and testability of the code.
  getOrderStyles(order: WorkOrderDocument): any {
    const timelineStart = this.timeColumns()[0];
    if (!timelineStart) return {};

    const start = this.parseDate(order.data.startDate).getTime();
    const end = this.parseDate(order.data.endDate).getTime();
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
  onOrderClick(orderId: string) {
    this.draftOrder.set(null); // Clear draft
    this.selectedOrderId.set(orderId);
  }

  onCellClick(centerId: string, date: Date) { 
    this.selectedOrderId.set(null);
    
    // Create the draft object ONCE here
    const isoDate = date.toISOString().split('T')[0];
    const newDraft: WorkOrderDocument = {
      docId: 'new-draft',
      docType: 'workOrder',
      data: {
        name: 'New Work Order',
        workCenterId: centerId,
        status: 'open' as WorkOrderStatus,
        startDate: isoDate,
        endDate: isoDate,
      },
    };
    
    // Set it to the signal
    this.draftOrder.set(newDraft);
  }

  isSelected(orderId: string): boolean {
    return this.selectedOrderId() === orderId;
  }

  isSlotSelected(centerId: string, date: Date): boolean { 
    const draft = this.draftOrder();
    if (!draft) return false;
    
    // Compare draft start date to this cell
    // (We parse the draft date back to check visual selection)
    const draftStart = this.parseDate(draft.data.startDate).getTime();
    return draft.data.workCenterId === centerId && draftStart === date.getTime();
  }

  getActiveOrderContext(): WorkOrderDocument | undefined {
    // 1. Existing Order
    if (this.selectedOrderId()) {
      return this.workOrders().find((o) => o.docId === this.selectedOrderId());
    }

    // 2. Draft Order (Stable Reference)
    const draft = this.draftOrder();
    if (draft) {
      return draft;
    }
    
    return undefined;
  }
  
  clearSelection() {
    this.selectedOrderId.set(null);
    this.draftOrder.set(null);
  }

  // --- PARSING & VALIDATION ---
  parseDate(dateStr: string): Date {
    if (!dateStr) return new Date();
    const parts = dateStr.split('-').map(Number);
    return new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  }

  hasOverlap(newOrder: WorkOrderDocument): boolean {
    const newStart = this.parseDate(newOrder.data.startDate).getTime();
    const newEnd = this.parseDate(newOrder.data.endDate).getTime();

    if (newEnd < newStart) {
      // @upgrade: Replace alert with a more user-friendly notification system.
      alert('Invalid Date Range: End Date cannot be before Start Date.');
      return true; 
    }

    return this.workOrders().some(existing => {
      if (existing.docId === newOrder.docId) return false;
      if (existing.data.workCenterId !== newOrder.data.workCenterId) return false;

      const otherStart = this.parseDate(existing.data.startDate).getTime();
      const otherEnd = this.parseDate(existing.data.endDate).getTime();

      return (newStart <= otherEnd) && (newEnd >= otherStart);
    });
  }

  onPanelSave(updatedOrder: WorkOrderDocument) {
    if (this.hasOverlap(updatedOrder)) {
      // @upgrade: Replace alert with a more user-friendly notification system.
      alert('Date Overlap Detected: The specified date range overlaps with an existing work order in the same work center.');
      return; 
    }

    this.saveOrder.emit(updatedOrder);
    this.clearSelection();
  }
}