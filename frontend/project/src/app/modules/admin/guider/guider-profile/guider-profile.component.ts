import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { Guiders } from 'app/shared/models/guiders.interface';
import { Observable, map } from 'rxjs';
import { ReviewDialogComponent } from '../../packages/review-dialog/review-dialog.component';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Packages } from 'app/shared/models/packages.interface';
import { Review } from 'app/shared/models/review.interface';

@Component({
  selector: 'app-guider-profile',
  templateUrl: './guider-profile.component.html',
  styleUrls: ['./guider-profile.component.scss']
})
export class GuiderProfileComponent implements OnInit {
  guiders: Observable<Guiders>;
  packages: Observable<Packages[]>;

    constructor(
    private route: ActivatedRoute,
    private dialog: MatDialog,
    private firestore: AngularFirestore
){}

ngOnInit(): void {
  this.guiders = this.route.data.pipe(map(data => data['guider']));
  const guiderId = this.route.snapshot.paramMap.get('id');
  this.packages = this.firestore
    .collection<Guiders>('guiders')
    .doc(guiderId)
    .collection<Packages>('packages')
    .valueChanges().pipe(
      map((packages) => {
        for (const pkg of packages) {
           this.getReviewsForPackage(pkg);
        }
        return packages;
      })  
    );
}
async getReviewsForPackage(pkg: Packages) {
  const reviewsSnapshot = await this.firestore.collection<Packages>('packages').doc(pkg.id).collection('review').get().toPromise();
  const reviews = reviewsSnapshot.docs.map(doc => doc.data() as Review);

  pkg.nbreviews = reviews.length;
  if (reviews.length > 0) {
    const totalRating = reviews.reduce((sum, review) => sum + (review.rate || 0), 0);
    pkg.review = parseFloat((totalRating / reviews.length).toFixed(1));
  } else {
    pkg.review = 0.0; // Ensure consistent formatting
  }
}

addReview(): void {
  console.log("hello addReview");
  const dialogRef = this.dialog.open(ReviewDialogComponent, {
    width: '30%',
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result === 'CONTINUE') {
      console.log('confirmed');
    } else {
      console.log('not confirmed');
    }
  });
}

open(url: string): void {
  window.open(url, '_blank');
}
}