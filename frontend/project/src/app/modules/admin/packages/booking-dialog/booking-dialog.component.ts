import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-booking-dialog',
  templateUrl: './booking-dialog.component.html',
  styleUrls: ['./booking-dialog.component.scss']
})
export class BookingDialogComponent {

  constructor(private dialogRef: MatDialogRef<BookingDialogComponent>) {}

  closeDialog() {
      this.dialogRef.close();
  }


}
