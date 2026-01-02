import { Component, input, output, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <--- Import this
import { WorkOrderDocument, WorkOrderStatus } from '../../models/models';

@Component({
  selector: 'app-add-edit-panel',
  standalone: true,
  imports: [CommonModule, FormsModule], // <--- Add here
  templateUrl: './add-edit-panel.html',
  styleUrls: ['./add-edit-panel.scss']
})
export class AddEditPanel {
  order = input.required<WorkOrderDocument>(); // The order to edit (or draft)
  
  close = output<void>();
  save = output<WorkOrderDocument>(); // <--- New Output

  // Local mutable state for the form
  formData: any = {};

  statusOptions: WorkOrderStatus[] = ['open', 'in-progress', 'blocked', 'complete'];

  constructor() {
    // Whenever the input order changes, copy it to our local form data
    effect(() => {
      const current = this.order();
      if (current) {
        // Create a shallow copy of the data object to avoid direct mutation
        this.formData = { ...current.data };
      }
    });
  }

  onSubmit() {
    // Construct the updated document
    const updatedDoc: WorkOrderDocument = {
      ...this.order(),
      data: this.formData
    };
    this.save.emit(updatedDoc);
  }
}