import { Component, OnInit, ViewChild } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { MatPaginator } from '@angular/material/paginator';
import { TopDest } from 'app/shared/models/topdest.interface';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-topdestml',
  templateUrl: './topdestml.component.html',
  styleUrls: ['./topdestml.component.scss']
})
export class TopdestmlComponent implements OnInit{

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
  // Adjust the query to include a 'where' filter for governorate equals 'mlrut'
  this.TopDest = this.firestore.collection<TopDest>('TopDestinations', ref => 
    ref.where('Governate', '==', 'Mount Lebanon')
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
