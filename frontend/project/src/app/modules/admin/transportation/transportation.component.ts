import { Component, OnInit, ViewChild } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { MatPaginator } from '@angular/material/paginator';
import { Transportation } from 'app/shared/models/transportation.interface';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-transportation',
  templateUrl: './transportation.component.html',
  styleUrls: ['./transportation.component.scss']
})
export class TransportationComponent implements OnInit{
  transportation: Observable<Transportation[]>;
  pagedTransportation: Transportation[] = [];
  filteredTransportation: Transportation[] = []; // Filtered list
  allTransportation: Transportation[] = []; // Original list
  searchQuery: string = ''; // Search variable
  pageSize: number = 6;

  ngOnInit(): void {
    this.getTaxi();
  }

  sortOptions = [
    { value: 'price-low-high', viewValue: 'Price: Low to High' },
    { value: 'price-high-low', viewValue: 'Price: High to Low' },
    { value: 'name-a-z', viewValue: 'Name: A-Z' },
    { value: 'name-z-a', viewValue: 'Name: Z-A' }
  ];
  
  selectedSortOption: string = 'sort by'; // Default sort option


  @ViewChild(MatPaginator) paginator: MatPaginator;

  constructor(private firestore: AngularFirestore) {}
  getTaxi() {
    this.transportation = this.firestore.collection<Transportation>('Transportation', ref => ref.where('published', '==', true)).valueChanges();
    this.transportation.subscribe(data => {
      this.allTransportation = data;
      this.filteredTransportation = [...this.allTransportation];
      this.updatePagedTransportation(0);  // Initialize pagination
    });
  }

  
  updatePagedTransportation(pageIndex: number) {
    const startIndex = pageIndex * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.pagedTransportation = this.filteredTransportation.slice(startIndex, endIndex); 
  }

  onPageChange(event: any) {
    this.updatePagedTransportation(event.pageIndex);
  }
  filterTransportation() {
    this.filteredTransportation = this.allTransportation.filter(transportation => {
      const nameMatch = this.searchQuery
        ? transportation.Name?.toLowerCase().includes(this.searchQuery.toLowerCase())
        : true;
 
     return nameMatch ;
    });

    this.updatePagedTransportation(0); // Reapply pagination
    this.paginator.pageIndex = 0; // Reset paginator
  }
  
sortTransportation() {
    if (!this.selectedSortOption) return; // If no sorting option selected, exit the function
  
    this.filteredTransportation.sort((a, b) => {
      let comparison = 0;
  
      // Function to convert price range symbols into numeric values
      function parsePriceRange(Price: string): number {
        switch (Price) {
          case '$':
            return 1;
          case '$$':
            return 2;
          case '$$$':
            return 3;
          case '$$$$':
            return 4;
          default:
            return 0; // Treat unknown or missing price range as the lowest
        }
      }
  
      const priceA = parsePriceRange(a.Price);
      const priceB = parsePriceRange(b.Price);
  
      switch (this.selectedSortOption) {
        case 'price-low-high':
          comparison = priceA - priceB;
          break;
        case 'price-high-low':
          comparison = priceB - priceA;
          break;
        case 'name-a-z':
          comparison = a.Name.localeCompare(b.Name);
          break;
        case 'name-z-a':
          comparison = b.Name.localeCompare(a.Name);
          break;
      }
      return comparison;
    });
  
    // Reapply pagination after sorting
    this.updatePagedTransportation(0);
    if (this.paginator) {
      this.paginator.pageIndex = 0; // Reset paginator
    }
  }
  
}


