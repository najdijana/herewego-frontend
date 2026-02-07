import { Component, OnInit, ViewChild } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { MatPaginator } from '@angular/material/paginator';
import { Restaurants } from 'app/shared/models/restaurants.interface';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-restaurants',
  templateUrl: './restaurants.component.html',
  styleUrls: ['./restaurants.component.scss']
})
export class RestaurantsComponent implements OnInit{

  restaurants: Observable<Restaurants[]>;
  pagedRestaurants: Restaurants[] = [];
  filteredRestaurants: Restaurants[] = []; // Filtered list
  allRestaurants: Restaurants[] = []; // Original list
  searchQuery: string = ''; // Search variable
  minPrice?: number; // Optional min price
  maxPrice?: number; // Optional max price
  pageSize: number = 6;
  typeFilter?: string;  
  mealsFilter?: string;
  locationFilter?: string;
  
  @ViewChild(MatPaginator) paginator: MatPaginator;
  cuisineFilter: any;

  constructor(private firestore: AngularFirestore) {}
  sortOptions = [
    { value: 'price-low-high', viewValue: 'Price: Low to High' },
    { value: 'price-high-low', viewValue: 'Price: High to Low' },
    { value: 'name-a-z', viewValue: 'Name: A-Z' },
    { value: 'name-z-a', viewValue: 'Name: Z-A' }
  ];
  
  selectedSortOption: string = 'sort by'; // Default sort option

  ngOnInit(): void {
    this.getRestaurants();
  }

  getRestaurants() {
    this.restaurants = this.firestore.collection<Restaurants>('Restaurants', ref => ref.where('published', '==', true)).valueChanges();
    this.restaurants.subscribe(data => {
        this.allRestaurants = data;
        this.filteredRestaurants = [...this.allRestaurants];
        this.updatePagedRestaurants(0);  // Initialize pagination
    });
}


  filterRestaurants() {
    this.filteredRestaurants = this.allRestaurants.filter(restaurants => {
      const nameMatch = this.searchQuery
        ? restaurants.Name?.toLowerCase().includes(this.searchQuery.toLowerCase())
        : true;
        const typeMatch = !this.typeFilter || (restaurants.Type && restaurants.Type.includes(this.typeFilter));
        const mealsMatch = !this.mealsFilter || (restaurants.Meals && restaurants.Meals.includes(this.mealsFilter));
    const locationMatch = !this.locationFilter || (restaurants.City && restaurants.City.toLowerCase().includes(this.locationFilter.toLowerCase()));
    const cuisineMatch = !this.cuisineFilter || (restaurants.Cuisine.some(cuisine => cuisine.toLowerCase().includes(this.cuisineFilter.toLowerCase())));

     return nameMatch && typeMatch && locationMatch && cuisineMatch && mealsMatch;
    });

    this.updatePagedRestaurants(0); // Reapply pagination
    this.paginator.pageIndex = 0; // Reset paginator
  }
  

  updatePagedRestaurants(pageIndex: number) {
    const startIndex = pageIndex * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.pagedRestaurants = this.filteredRestaurants.slice(startIndex, endIndex); 
  }

  onPageChange(event: any) {
    this.updatePagedRestaurants(event.pageIndex);
  }
  sortRestaurants() {
    if (!this.selectedSortOption) return; // If no sorting option selected, exit the function
  
    this.filteredRestaurants.sort((a, b) => {
      let comparison = 0;
  
      // Function to convert price range symbols into numeric values
      function parsePriceRange(priceRange: string): number {
        switch (priceRange) {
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
  
      const priceA = parsePriceRange(a.Price_range);
      const priceB = parsePriceRange(b.Price_range);
  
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
    this.updatePagedRestaurants(0);
    if (this.paginator) {
      this.paginator.pageIndex = 0; // Reset paginator
    }
  }
  
}
