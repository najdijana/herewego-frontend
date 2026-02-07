import { Component, OnInit } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Guiders } from 'app/shared/models/guiders.interface';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-guider',
  templateUrl: './guider.component.html',
  styleUrls: ['./guider.component.scss']
})
export class GuiderComponent implements OnInit{

  guiders$: Observable<Guiders[]>;
  constructor(private firestore: AngularFirestore) {}

  ngOnInit(): void {
    this.guiders$ = this.firestore.collection<Guiders>('guiders').valueChanges();
 
  }

}
