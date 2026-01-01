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
    // 1. Determine Start Date (Based on Earliest Order)
    let start: Date;

    if (orders.length === 0) {
      // No data? Start from today
      const today = new Date();
      start = new Date(today.getFullYear(), today.getMonth(), 1);
    } else {
      // Find the EARLIEST start date in your entire dataset
      const startDates = orders.map(o => new Date(o.data.startDate).getTime());
      const minDate = Math.min(...startDates);
      start = new Date(minDate);
    }

    // 2. "Snap" the Start Date based on the View Mode
    // This makes the chart look clean (e.g. Weeks start on Sunday, Months on 1st)
    if (mode === 'Month') {
      start.setDate(1); // Snap to 1st of month
    } 
    else if (mode === 'Week') {
      // Snap to the previous Sunday (Start of week)
      const day = start.getDay(); // 0 is Sunday
      start.setDate(start.getDate() - day); 
    }
    else if (mode === 'Day') {
      // Add a tiny 2-day "breathing room" buffer so the bar isn't flush left
      start.setDate(start.getDate() - 2);
    }

    // 3. Determine End Date (Exactly 1 Year from the adjusted start)
    const end = new Date(start);
    end.setFullYear(start.getFullYear() + 1);

    // 4. Generate the Columns
    const newColumns: Date[] = [];
    const current = new Date(start);

    // Safety brake increased to 400 to cover full year of days (365 + buffer)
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

  // Add these inside your Timeline class

  // Helper to calculate the CSS position for a specific order
  getOrderStyles(order: WorkOrderDocument): any {
    // 1. Get the start of the timeline (the first column)
    const timelineStart = this.timeColumns()[0];
    
    // Safety check: if grid isn't generated yet, return nothing
    if (!timelineStart) return {};

    const start = new Date(order.data.startDate).getTime();
    const end = new Date(order.data.endDate).getTime();
    const timelineStartMs = timelineStart.getTime();

    // 2. Calculate duration and start offset in DAYS
    const oneDay = 1000 * 60 * 60 * 24;
    
    // How many days from the start of the chart does this order begin?
    const daysFromStart = (start - timelineStartMs) / oneDay;
    
    // How long is the order? (+1 adds the final day itself)
    const durationDays = ((end - start) / oneDay) + 1; 

    // 3. Convert days to PIXELS based on current view
    // These numbers must match the width of your grid columns in CSS/HTML
    let pxPerDay = 60; 
    
    if (this.viewMode() === 'Week') {
      pxPerDay = 120 / 7; // Width of week column / 7 days
    } else if (this.viewMode() === 'Month') {
      pxPerDay = 150 / 30; // Approx width of month column / 30 days
    }

    return {
      left: `${daysFromStart * pxPerDay}px`,
      width: `${durationDays * pxPerDay}px`,
      backgroundColor: this.getStatusColor(order.data.status),
      color: this.getStatusTextColor(order.data.status)
    };
  }

  // Color Mapping Helpers
  getStatusColor(status: string): string {
    switch (status) {
      case 'complete': return '#d4f5d1'; // Light Green
      case 'in-progress': return '#e0e7ff'; // Light Blue
      case 'blocked': return '#fee2e2'; // Light Red
      default: return '#f3f4f6'; // Grey (Open)
    }
  }
  
  getStatusTextColor(status: string): string {
     switch (status) {
      case 'complete': return '#1f7a1f'; // Dark Green
      case 'in-progress': return '#3730a3'; // Dark Blue
      case 'blocked': return '#991b1b'; // Dark Red
      default: return '#374151'; // Dark Grey
    }
  }
}