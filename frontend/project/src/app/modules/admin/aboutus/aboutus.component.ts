import { Component, OnInit } from '@angular/core';
import { AngularFirestore, DocumentReference } from '@angular/fire/compat/firestore';
import { Observable, forkJoin, throwError } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { AboutUs } from 'app/shared/models/aboutus.interface';
import { Founders } from 'app/shared/models/founders.interface';
import { Services } from 'app/shared/models/services.interface';

@Component({
  selector: 'app-aboutus',
  templateUrl: './aboutus.component.html',
  styleUrls: ['./aboutus.component.scss'],
})
export class AboutusComponent implements OnInit {
  aboutUsData$: Observable<AboutUs[]>;
  foundersData$: Observable<Founders[]>; // Observable of array of Founders objects
  servicesData$: Observable<Services[]>; // Observable of array of Services objects
  
  constructor(private firestore: AngularFirestore) {}

  ngOnInit() {
    this.getAboutUsData();
    this.getFoundersData();
    this.getServicesData();

    // Explicit subscription with console output for services data
    this.servicesData$.subscribe(
      (data) => console.log('Services Data from subscription:', data),
      (error) => console.error('Error in Services Observable from subscription:', error)
    );
  }

  private getAboutUsData() {
    this.aboutUsData$ = this.firestore.collection<AboutUs>('About Us').valueChanges().pipe(
      catchError((error) => {
        console.error('Error fetching About Us data:', error);
        return throwError(error);
      })
    );
  }

  private getFoundersData() {
    this.foundersData$ = this.firestore.collection<Founders>('Founders').valueChanges().pipe(
      catchError((error) => {
        console.error('Error fetching Founders data:', error);
        return throwError(error);
      })
    );
  }
  private getServicesData() {
    this.servicesData$ = this.aboutUsData$.pipe(
      switchMap((aboutUsData: AboutUs[]) => {
        if (aboutUsData.length === 0) {
          throw new Error("No data found in About Us collection");
        }
  
        const aboutUsDocId = "2ftr8U8bWcd8mq00ZYvG"; 
  
        const servicesCollectionRef = this.firestore.collection('About Us')
          .doc(aboutUsDocId)
          .collection<Services>('Services');
  
        return servicesCollectionRef.valueChanges().pipe(
          map((servicesData: Services[]) => {
            console.log("Retrieved Services Data:", servicesData);
            return servicesData;
          }),
          catchError((error) => {
            console.error("Error fetching Services subcollection:", error);
            return throwError(error);
          })
        );
      }),
      catchError((error) => {
        console.error("Error in observable chain:", error);
        return throwError(error);
      })
    );
  }
  
  
}