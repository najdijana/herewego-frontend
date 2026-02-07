import { Component, OnInit, ViewChild } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { MatPaginator } from '@angular/material/paginator';
import { Observable, Subject } from 'rxjs';
import { map, takeUntil } from 'rxjs/operators';
import { Packages } from 'app/shared/models/packages.interface';
import { PackageService } from './service/package.service';
import { MatDialog } from '@angular/material/dialog';
import { BookingDialogComponent } from './booking-dialog/booking-dialog.component';
import { Review } from 'app/shared/models/review.interface';
import { RoleTypeOptions, User } from 'app/shared/models/user.interface';
import { AuthService } from 'app/shared/services/auth.service';

@Component({
  selector: 'app-packages',
  templateUrl: './packages.component.html',
  styleUrls: ['./packages.component.scss'],
})


export class PackagesComponent implements OnInit {
  packages: Observable<Packages[]>;
  pagedPackages: Packages[] = [];
  filteredPackages: Packages[] = []; // Filtered list
  allPackages: Packages[] = []; // Original list
  searchQuery: string = ''; // Search variable
  minPrice?: number; // Optional min price
  maxPrice?: number; // Optional max price
  pageSize: number = 6;
  daysFilter: number;
  personsFilter: number;
  showFiller: boolean = false; // Default value, can be true or false
  private _unsubscribeAll: Subject<any> = new Subject<any>();


  sortOptions = [
    { value: 'price-low-high', viewValue: 'Price: Low to High' },
    { value: 'price-high-low', viewValue: 'Price: High to Low' },
    { value: 'name-a-z', viewValue: 'Name: A-Z' },
    { value: 'name-z-a', viewValue: 'Name: Z-A' },
    { value: 'reviews-low-high', viewValue: 'Reviews: Low to High' },
    { value: 'reviews-high-low', viewValue: 'Reviews: High to Low' },

  ];
  
  selectedSortOption: string = 'sort by'; // Default sort option

  user:User;
  role:RoleTypeOptions;

  @ViewChild(MatPaginator) paginator: MatPaginator;

  constructor(private packageService: PackageService,private dialog: MatDialog,private authService:AuthService) {}

  ngOnInit() {
    this.getPackages();
    this.authService.firestoreUser$.pipe(takeUntil(this._unsubscribeAll)).subscribe(firebaseUser => {
      this.user = firebaseUser;
      console.log("this.user",this.user)
    });   

  }

  getPackages() {
    this.packages = this.packageService.collection().valueChanges()
      .pipe(
        map((packages) => {
          this.allPackages = packages; // Store the original list
          this.filteredPackages = packages; // Initial full list
          for (const pkg of this.allPackages) {
             this.getReviewsForPackage(pkg);
          }
          this.updatePagedPackages(0); // Set initial pagination
          console.log("packages",packages)
          return packages;
        })  
      );
  }

  async getReviewsForPackage(pkg: Packages) {
    const reviewsSnapshot = await this.packageService.collection().doc(pkg.id).collection('review').get().toPromise();
    const reviews = reviewsSnapshot.docs.map(doc => doc.data() as Review);
  
    pkg.nbreviews = reviews.length;
    if (reviews.length > 0) {
      const totalRating = reviews.reduce((sum, review) => sum + (review.rate || 0), 0);
      pkg.review = parseFloat((totalRating / reviews.length).toFixed(1));
    } else {
      pkg.review = 0.0; // Ensure consistent formatting
    }
  }

  filterPackages() {
    this.filteredPackages = this.allPackages.filter(pkg => {
      const nameMatch = this.searchQuery
        ? pkg.packageName?.toLowerCase().includes(this.searchQuery.toLowerCase())
        : true;
      
        const isPriceFilterActive = this.minPrice !== undefined && this.maxPrice !== undefined;
        const daysFilterApplied = this.daysFilter !== null && this.daysFilter !== undefined && this.daysFilter !== 0;
        const personsFilterApplied = this.personsFilter !== null && this.personsFilter !== undefined && this.personsFilter !== 0;
    
        let priceMatch = true;
        if (this.minPrice !== undefined && this.maxPrice !== undefined) {
          priceMatch = pkg.budget >= (this.minPrice ?? 0) && pkg.budget <= (this.maxPrice ?? Infinity);
        } else if (this.minPrice !== undefined) {
          priceMatch = pkg.budget >= (this.minPrice ?? 0); // Only min specified
        } else if (this.maxPrice !== undefined) {
          priceMatch = pkg.budget <= (this.maxPrice ?? Infinity); // Only max specified
        }
  
      let daysMatch = true;
      if (daysFilterApplied) {
        daysMatch = pkg.days === this.daysFilter;
      }
  
      let personsMatch = true;
      if (personsFilterApplied) {
        personsMatch = pkg.persons === this.personsFilter;
      }
  
      return nameMatch && priceMatch && daysMatch && personsMatch;
     });


    this.updatePagedPackages(0); // Reapply pagination
    this.paginator.pageIndex = 0; // Reset paginator
  }

  updatePagedPackages(pageIndex: number) {
    const startIndex = pageIndex * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.pagedPackages = this.filteredPackages.slice(startIndex, endIndex); // Adjust paged packages
  }

  onPageChange(event: any) {
    this.updatePagedPackages(event.pageIndex);
  }

  sortPackages() {
    switch (this.selectedSortOption) {
      case 'price-low-high':
        this.filteredPackages.sort((a, b) => a.budget - b.budget);
        break;
      case 'price-high-low':
        this.filteredPackages.sort((a, b) => b.budget - a.budget);
        break;
        case 'name-a-z':
          this.filteredPackages.sort((a, b) => {
            const nameA = a.packageName?.toLowerCase();
            const nameB = b.packageName?.toLowerCase();
            if (!nameA || !nameB) {
              console.error('Invalid package name found:', a.packageName, b.packageName);
              return 0; // Handle invalid data by leaving the order unchanged
            }
            return nameA.localeCompare(nameB);
          });
          break;
        case 'name-z-a':
          this.filteredPackages.sort((a, b) => {
            const nameA = b.packageName?.charAt(0).toLowerCase();
            const nameB = a.packageName?.charAt(0).toLowerCase();
            return nameA.localeCompare(nameB);
          });
          break;
          case 'reviews-low-high':
            this.filteredPackages.sort((a, b) => a.review - b.review);
            break;
          case 'reviews-high-low':
            this.filteredPackages.sort((a, b) => b.review - a.review);
            break;
    }

    this.updatePagedPackages(0); // Reapply pagination
    this.paginator.pageIndex = 0; // Reset paginator
  }

  booking():void{
    console.log("hello booking");
    const dialogRef = this.dialog.open(BookingDialogComponent, {
      width: '30%',
    });
  
    dialogRef.afterClosed().pipe(map(result => result === 'CONTINUE')).subscribe((value) => {
          if (value) {
              console.log('confirmed');
          } else {
              console.log('not confirmed');
          }
      });
    }
}
