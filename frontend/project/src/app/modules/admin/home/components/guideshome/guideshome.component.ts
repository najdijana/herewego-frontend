import { Component, OnInit } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Router } from '@angular/router';
import { GuiderService } from 'app/modules/admin/guider/services/guider-profile.service';
import { Guiders } from 'app/shared/models/guiders.interface';
import { Observable, catchError, throwError } from 'rxjs';

@Component({
  selector: 'app-guideshome',
  templateUrl: './guideshome.component.html',
  styleUrls: ['./guideshome.component.scss']
})
export class GuideshomeComponent implements OnInit {
  guidersData$: Observable<Guiders[]>; // Observable of array of Founders objects
  
  constructor(private firestore: AngularFirestore, public router : Router,public guiderService:GuiderService) {}

  ngOnInit() {
    this.getGuidersData();
  }


private getGuidersData() {
  this.guidersData$ = this.firestore.collection<Guiders>('guiders', ref => ref.limit(3)).valueChanges();
  /*this.guidersData$ =  this.guiderService.collection((ref) =>
    ref.limit(3) // Set a limit to 3 results
  ).valueChanges().pipe(
    catchError((error) => {
      console.error('Error fetching Guiders data:', error); // Log the error
      return throwError(error); // Throw the error for further handling
    })
  );*/
}

goToGuiderDetail(id):void{
  this.router.navigate(['/guider/'+id+'/details']);
}

}


