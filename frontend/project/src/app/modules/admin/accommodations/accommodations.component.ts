import { Component, OnInit, ViewChild } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { MatPaginator } from '@angular/material/paginator';
import { Accommodations } from 'app/shared/models/accommodations.interface';
import { Observable, map } from 'rxjs';

@Component({
  selector: 'app-accommodations',
  templateUrl: './accommodations.component.html',
  styleUrls: ['./accommodations.component.scss']
})
export class AccommodationsComponent implements OnInit{


  ngOnInit(): void {
    this.getAccommodations();
  }

  accommodations: Observable<Accommodations[]>;
  pagedAccommodations: Accommodations[] = [];
  filteredAccommodations: Accommodations[] = [];
  allAccommodations: Accommodations[] = [];
  searchQuery: string = ''; 
  minPrice?: number; 
  maxPrice?: number; 
  pageSize: number = 6;
  cityFilter: string;
  guestsFilter: number;
  petsFilter: boolean = false;

  @ViewChild(MatPaginator) paginator: MatPaginator;

  constructor(private firestore: AngularFirestore) {}

  sortOptions = [
    { value: 'price-low-high', viewValue: 'Price: Low to High' },
    { value: 'price-high-low', viewValue: 'Price: High to Low' },
    { value: 'name-a-z', viewValue: 'Name: A-Z' },
    { value: 'name-z-a', viewValue: 'Name: Z-A' },
    { value: 'guests-low-high', viewValue: 'Guests: Low to High' },
    { value: 'guests-high-low', viewValue: 'Guests: High to Low' },
    { value: 'bedroom-low-high', viewValue: 'Bedrooms: Low to High' },
    { value: 'bedroom-high-low', viewValue: 'Bedrooms: High to Low' },

  ];
  
  selectedSortOption: string = 'sort by'; // Default sort option


  getAccommodations() {
    this.accommodations = this.firestore.collection<Accommodations>('Accomodation', ref => ref.where('published', '==', true)).valueChanges();
    this.accommodations.subscribe(data => {
        this.allAccommodations = data;
        this.filteredAccommodations = [...this.allAccommodations];
        this.updatePagedAccommodations(0);  // Initialize pagination
    });
}

filterAccommodations() {
  this.filteredAccommodations = this.allAccommodations.filter(accommodations => {
    const nameMatch = this.searchQuery
      ? accommodations.Name?.toLowerCase().includes(this.searchQuery.toLowerCase())
      : true;
      const cityMatch = !this.cityFilter || (accommodations.City && accommodations.City.toLowerCase().includes(this.cityFilter.toLowerCase()));
      const petsMatch = this.petsFilter ? accommodations.Pets === this.petsFilter : true;
      const guestsMatch = !this.guestsFilter || accommodations.Nb_guests === this.guestsFilter;

      let priceMatch = true;
      if (this.minPrice !== undefined && this.maxPrice !== undefined) {
        priceMatch = accommodations.Price >= (this.minPrice ?? 0) && accommodations.Price <= (this.maxPrice ?? Infinity);
      } else if (this.minPrice !== undefined) {
        priceMatch = accommodations.Price >= (this.minPrice ?? 0); // Only min specified
      } else if (this.maxPrice !== undefined) {
        priceMatch = accommodations.Price <= (this.maxPrice ?? Infinity); // Only max specified
      }
   


    return nameMatch && priceMatch && cityMatch && guestsMatch && petsMatch;
  });
  this.updatePagedAccommodations(0); // Reapply pagination
  this.paginator.pageIndex = 0; // Reset paginator
  console.log('Filtered Accommodations:', this.filteredAccommodations);
}


  updatePagedAccommodations(pageIndex: number) {
    const startIndex = pageIndex * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.pagedAccommodations = this.filteredAccommodations.slice(startIndex, endIndex); // Adjust paged packages
  }

  onPageChange(event: any) {
    this.updatePagedAccommodations(event.pageIndex);
  }



  
  sortAccommodations() {
    switch (this.selectedSortOption) {
      case 'price-low-high':
        this.filteredAccommodations.sort((a, b) => a.Price - b.Price);
        break;
      case 'price-high-low':
        this.filteredAccommodations.sort((a, b) => b.Price - a.Price);
        break;
        case 'name-a-z':
          this.filteredAccommodations.sort((a, b) => {
            const nameA = a.Name?.toLowerCase();
            const nameB = b.Name?.toLowerCase();
            if (!nameA || !nameB) {
              console.error('Invalid package name found:', a.Name, b.Name);
              return 0; // Handle invalid data by leaving the order unchanged
            }
            return nameA.localeCompare(nameB);
          });
          break;
        case 'name-z-a':
          this.filteredAccommodations.sort((a, b) => {
            const nameA = b.Name?.charAt(0).toLowerCase();
            const nameB = a.Name?.charAt(0).toLowerCase();
            return nameA.localeCompare(nameB);
          });
          break;
          case 'guests-low-high':
            this.filteredAccommodations.sort((a, b) => a.Nb_guests - b.Nb_guests);
            break;
          case 'guests-high-low':
            this.filteredAccommodations.sort((a, b) => b.Nb_guests - a.Nb_guests);
            break;
            case 'bedrooms-low-high':
              this.filteredAccommodations.sort((a, b) => a.Nb_bedrooms - b.Nb_bedrooms);
              break;
            case 'bedrooms-high-low':
              this.filteredAccommodations.sort((a, b) => b.Nb_bedrooms - a.Nb_bedrooms);
              break;
    }

    this.updatePagedAccommodations(0); // Reapply pagination
    this.paginator.pageIndex = 0; // Reset paginator
  }

}
