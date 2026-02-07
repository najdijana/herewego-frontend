import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-review-dialog',
  templateUrl: './review-dialog.component.html',
  styleUrls: ['./review-dialog.component.scss']
})
export class ReviewDialogComponent {
  rating: number = 0;
  reviewTitle: string = '';
  reviewMessage: string = '';

  constructor(private dialogRef: MatDialogRef<ReviewDialogComponent>) {}

  closeDialog() {
      this.dialogRef.close();
  }
  setRating(star: number) {
      this.rating = star;
  }

  submitReview() {
      // Logic to handle the review submission
      console.log('Rating:', this.rating);
      console.log('Title:', this.reviewTitle);
      console.log('Message:', this.reviewMessage);

      this.dialogRef.close();
      // Close the dialog once the review is submitted
  }
}
