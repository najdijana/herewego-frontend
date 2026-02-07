import { Component, OnInit, ViewChild } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { MatPaginator } from '@angular/material/paginator';
import { TopDest } from 'app/shared/models/topdest.interface';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-topdestakkar',
  templateUrl: './topdestakkar.component.html',
  styleUrls: ['./topdestakkar.component.scss']
})
export class TopdestakkarComponent implements OnInit{

  ngOnInit(): void {
    this.getTopDest();
  }

  
  @ViewChild(MatPaginator) paginator: MatPaginator;
  
  constructor(private firestore: AngularFirestore) {}

  TopDest: Observable<TopDest[]>;
  pagedTopDest: TopDest[] = [];
  filteredTopDest: TopDest[] = []; // Filtered list
  allTopDest: TopDest[] = []; // Original list
  pageSize: number = 6;

getTopDest() {
  // Adjust the query to include a 'where' filter for governorate equals 'akkarrut'
  this.TopDest = this.firestore.collection<TopDest>('TopDestinations', ref => 
    ref.where('Governate', '==', 'Akkar')
  ).valueChanges();

  this.TopDest.subscribe(data => {
    this.allTopDest = data;
    this.filteredTopDest = [...this.allTopDest];
    this.updatePagedTopDest(0);  // Initialize pagination
  });
}

  updatePagedTopDest(pageIndex: number) {
    const startIndex = pageIndex * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.pagedTopDest = this.filteredTopDest.slice(startIndex, endIndex); 
  }

  onPageChange(event: any) {
    this.updatePagedTopDest(event.pageIndex);
  }
}
