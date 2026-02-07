import { Component, OnInit, ViewChild } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { MatPaginator } from '@angular/material/paginator';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Activities } from 'app/shared/models/activities.interface';  // Ensure this path is correct

@Component({
  selector: 'app-activities',
  templateUrl: './activities.component.html',
  styleUrls: ['./activities.component.scss'],
})
export class ActivitiesComponent implements OnInit {
  activities: Observable<Activities[]>;
  pagedActivities: Activities[] = [];
  filteredActivities: Activities[] = []; // Filtered list
  allActivities: Activities[] = []; // Original list
  searchQuery: string = ''; // Search variable
  minPrice?: number; // Optional min price
  maxPrice?: number; // Optional max price
  pageSize: number = 6;
  typeFilter?: string;
  locationFilter?: string;

  sortOptions = [
    { value: 'price-low-high', viewValue: 'Price: Low to High' },
    { value: 'price-high-low', viewValue: 'Price: High to Low' },
    { value: 'name-a-z', viewValue: 'Name: A-Z' },
    { value: 'name-z-a', viewValue: 'Name: Z-A' }
  ];
  
  selectedSortOption: string = 'sort by'; // Default sort option

  @ViewChild(MatPaginator) paginator: MatPaginator;

  constructor(private firestore: AngularFirestore) {}

  ngOnInit() {
    this.getActivities();
  }

  getActivities() {
    this.firestore.collection<Activities>('Activities', ref => ref.where('published', '==', true)).valueChanges()
    .pipe(
      map(activities => {
        console.log('Activities fetched:', activities);
        this.allActivities = activities;
        this.filteredActivities = activities;
        this.updatePagedActivities(0);
      }),
      catchError(error => {
        console.error('Error fetching activities:', error);
        return throwError(error);
      })
    ).subscribe(); // Add this to ensure the Observable is subscribed
  }
  


  filterActivities() {
    this.filteredActivities = this.allActivities.filter(activity => {
      const nameMatch = this.searchQuery
        ? activity.Place?.toLowerCase().includes(this.searchQuery.toLowerCase())
        : true;
      const priceMatch = (!this.minPrice || activity.Price >= this.minPrice) &&
                         (!this.maxPrice || activity.Price <= this.maxPrice);
     const typeMatch = !this.typeFilter || activity.Type === this.typeFilter;
     const locationMatch = !this.locationFilter || (activity.City && activity.City.toLowerCase().includes(this.locationFilter.toLowerCase()));

     return nameMatch && priceMatch && typeMatch && locationMatch;
    });

    this.updatePagedActivities(0); // Reapply pagination
    this.paginator.pageIndex = 0; // Reset paginator
  }

  updatePagedActivities(pageIndex: number) {
    const startIndex = pageIndex * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.pagedActivities = this.filteredActivities.slice(startIndex, endIndex); // Adjust paged activities
  }

  onPageChange(event: any) {
    this.updatePagedActivities(event.pageIndex);
  }

  sortActivities() {
    if (!this.selectedSortOption) return;
      this.filteredActivities.sort((a, b) => {
        let comparison = 0;
  
    
        const priceA = a.Price;
        const priceB = b.Price;
    
      switch (this.selectedSortOption) {
        case 'price-low-high':
        comparison = priceA - priceB;
        break;
      case 'price-high-low':
        comparison = priceB - priceA;
        break;
        case 'name-a-z':
          comparison = a.Place.localeCompare(b.Place);
          break;
        case 'name-z-a':
          comparison = b.Place.localeCompare(a.Place);
          break;
      }
      return comparison;
    });

    this.updatePagedActivities(0); // Reapply pagination
    this.paginator.pageIndex = 0; // Reset paginator
  }
}
