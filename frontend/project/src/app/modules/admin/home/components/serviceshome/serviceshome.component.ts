import { Component, OnInit } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { AboutUs } from 'app/shared/models/aboutus.interface';
import { Services } from 'app/shared/models/services.interface';
import { Observable, catchError, map, switchMap, throwError } from 'rxjs';

@Component({
  selector: 'app-serviceshome',
  templateUrl: './serviceshome.component.html',
  styleUrls: ['./serviceshome.component.scss']
})
export class ServiceshomeComponent implements OnInit  {
  servicesData$: Observable<Services[]>; // Observable of Services objects
  aboutUsData$: Observable<AboutUs[]>; // Observable of About Us data

  constructor(private firestore: AngularFirestore) {}
  ngOnInit() {
    // Fetch About Us data before getting Services data
    this.aboutUsData$ = this.firestore.collection<AboutUs>('About Us').valueChanges().pipe(
      catchError((error) => {
        console.error("Error fetching About Us data:", error);
        return throwError(error);
      })
    );

    this.getServicesData();
  }

  private getServicesData() {
    this.servicesData$ = this.aboutUsData$.pipe(
      switchMap((aboutUsData: AboutUs[]) => {
        if (aboutUsData.length === 0) {
          throw new Error("No data found in About Us collection");
        }

        // Get the correct document ID
        const aboutUsDocId = "2ftr8U8bWcd8mq00ZYvG"; // Ensure this ID is valid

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
