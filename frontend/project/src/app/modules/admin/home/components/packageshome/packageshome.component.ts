import { Component, OnInit } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Observable, map } from 'rxjs';
import { Packages } from 'app/shared/models/packages.interface';
import { PackageService } from 'app/modules/admin/packages/service/package.service';
import { BookingDialogComponent } from 'app/modules/admin/packages/booking-dialog/booking-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { Review } from 'app/shared/models/review.interface';

@Component({
  selector: 'app-packageshome',
  templateUrl: './packageshome.component.html',
  styleUrls: ['./packageshome.component.scss']
})
export class PackageshomeComponent implements OnInit {
  packages$: Observable<Packages[]>; // Observable for the packages data

  constructor(private packageService: PackageService, private dialog: MatDialog,  ) {
  }

  ngOnInit() {
    this.getTopRatedPackages(); // Log fetching data
  }

  getTopRatedPackages() {
    console.log("Fetching top-rated packages"); // Log data fetching
    this.packages$ = this.packageService.collection((ref) =>
      ref.where('review', '>', 4.2).limit(3) // Query with conditions and limit
    ).valueChanges().pipe(
      map((packages) => {
        // for (const pkg of packages) {
        //    this.getReviewsForPackage(pkg);
        // }
        return packages;
      })  
    );

    // // Subscribe to packages$ and log the result
    // this.packages$.subscribe(
    //   (packages) => console.log("Fetched packages:", packages), // Log fetched packages
    //   (error) => console.error("Error fetching packages:", error) // Log errors
    // );
  }
  async getReviewsForPackage(pkg: Packages) {
    const reviewsSnapshot = await this.packageService.collection().doc(pkg.id).collection('review').get().toPromise();
    const reviews = reviewsSnapshot.docs.map(doc => doc.data() as Review);
  
    pkg.nbreviews = reviews.length;
    if (reviews.length > 0) {
      const totalRating = reviews.reduce((sum, review) => sum + (review.rate || 0), 0);
      pkg.review = parseFloat((totalRating / reviews.length).toFixed(1));
    } else {
      pkg.review = 0.0; // Ensure consistent formatting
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

}
