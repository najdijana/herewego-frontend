import { Component, OnInit } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { AboutUs } from 'app/shared/models/aboutus.interface';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-aboutushome',
  templateUrl: './aboutushome.component.html',
  styleUrls: ['./aboutushome.component.scss']
})
export class AboutushomeComponent implements OnInit {
  aboutUsData$: Observable<AboutUs[]>;

  constructor(private firestore: AngularFirestore) {}

  ngOnInit() {
    this.getAboutUsData();
  }

  getAboutUsData() {
    this.aboutUsData$ = this.firestore.collection<AboutUs>('About Us').valueChanges();
  }


}
