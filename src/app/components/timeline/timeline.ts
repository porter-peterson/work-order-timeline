import { Component, signal, input, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { WorkCenterDocument, WorkOrderDocument } from '../../models/models';

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [CommonModule, NgSelectModule, FormsModule], 
  templateUrl: './timeline.html',
  styleUrls: ['./timeline.scss']
})
export class Timeline {
  
  // --- INPUTS ---
  workCenters = input<WorkCenterDocument[]>([]);
  workOrders = input<WorkOrderDocument[]>([]);

  // --- STATE ---
  timescales = ['Day', 'Week', 'Month'];
  viewMode = signal<string>('Day');
  timeColumns = signal<Date[]>([]);

  // --- ROWS ---
  timelineRows = computed(() => {
    const centers = this.workCenters();
    const orders = this.workOrders();
    return centers.map(center => ({
      center: center,
      orders: orders.filter(o => o.data.workCenterId === center.docId)
    }));
  });

  constructor() {
    // Regenerate whenever View Mode OR Data changes
    effect(() => {
      this.generateTimeline(this.viewMode(), this.workOrders());
    });
  }

  generateTimeline(mode: string, orders: WorkOrderDocument[]) {
    // 1. Determine Start Date
    let start: Date;

    if (orders.length === 0) {
      // No data? Start from today
      const today = new Date();
      start = new Date(today.getFullYear(), today.getMonth(), 1);
    } else {
      // Has data? Find the EARLIEST start date
      const startDates = orders.map(o => new Date(o.data.startDate).getTime());
      const minDate = Math.min(...startDates);
      
      start = new Date(minDate);
      // Normalize to the 1st of that month for a clean look
      start.setDate(1); 
    }

    // 2. Determine End Date (Exactly 1 Year later)
    const end = new Date(start);
    end.setFullYear(start.getFullYear() + 1);

    // 3. Generate the columns loop
    const newColumns: Date[] = [];
    const current = new Date(start);

    // Safety brake (380 days covers a full year + buffer for Day view)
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
}