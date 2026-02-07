import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Packages } from 'app/shared/models/packages.interface';
import { BookingDialogComponent } from '../booking-dialog/booking-dialog.component';
import { map } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { ReviewDialogComponent } from '../review-dialog/review-dialog.component';
import { ReviewService } from './service/reviews.service';
import { Reviews } from 'app/shared/models/review.interface';
import { Timestamp } from '@angular/fire/firestore';

@Component({
  selector: 'app-packagedetails',
  templateUrl: './packagedetails.component.html',
  styleUrls: ['./packagedetails.component.scss']
})
export class PackagedetailsComponent implements OnInit {
  package:Packages;
  reviews:Reviews;
  averageRating: number;

  constructor(private route: ActivatedRoute,
    private dialog: MatDialog,
    private router: Router,
    private reviewSerive:ReviewService) {
}

  ngOnInit(): void {

    this.package = this.route.snapshot?.data?.property as Packages;
    console.log('test --> package = ', this.package);

     // Convert startDate from Timestamp to Date if it exists
     if (this.package.startDate instanceof Timestamp) {
      this.package.startDate = this.package.startDate.toDate();
    }

    this.reviewSerive.setParentPathPackage(this.package.id);
    this.reviewSerive.collection().valueChanges().subscribe((review)=>{
      console.log("review",review);
      this.reviews = review;
      this.calculateAverageRating();
    });
  }

  calculateAverageRating(): void {
    if (this.reviews.length > 0) {
      const totalRating = this.reviews.reduce((sum, review) => sum + (review.rate || 0), 0);
      this.package.review = parseFloat((totalRating / this.reviews.length).toFixed(1));
    } else {
      this.package.review = 0;
    }
  }

  booking():void{
    console.log("hello booking");
    const dialogRef = this.dialog.open(BookingDialogComponent, {
      width: '30%',
    });
  
    dialogRef.afterClosed().pipe(map(result => result === 'CONTINUE')).subscribe((value) => {
          if (value) {
              console.log('confirmed');
          } else {
              console.log('not confirmed');
          }
      });
    }

    addReview():void{
      console.log("hello addReview");
      const dialogRef = this.dialog.open(ReviewDialogComponent, {
        width: '30%',
      });
    
      dialogRef.afterClosed().pipe(map(result => result === 'CONTINUE')).subscribe((value) => {
            if (value) {
                console.log('confirmed');
            } else {
                console.log('not confirmed');
            }
        });
      }

}
