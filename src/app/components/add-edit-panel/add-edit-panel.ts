import { Component, input, output, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { WorkOrderDocument, WorkOrderStatus } from '../../models/models';

// @upgrade: Add NgbDatepickerModule for better date selection UI.
@Component({
  selector: 'app-add-edit-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-edit-panel.html',
  styleUrls: ['./add-edit-panel.scss']
})
export class AddEditPanel {
  order = input.required<WorkOrderDocument>(); 
  
  close = output<void>();
  save = output<WorkOrderDocument>(); 

  formData: any = {};

  statusOptions: WorkOrderStatus[] = ['open', 'in-progress', 'blocked', 'complete'];

  constructor() {

    effect(() => {
      const current = this.order();
      if (current) {
        this.formData = { ...current.data };
      }
    });
  }

  onSubmit() {
    const updatedDoc: WorkOrderDocument = {
      ...this.order(),
      data: this.formData
    };
    this.save.emit(updatedDoc);
  }
}