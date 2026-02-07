import { Component, HostListener, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSelectChange } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Accommodations } from 'app/shared/models/accommodations.interface';
import { Activities } from 'app/shared/models/activities.interface';
import { Restaurants } from 'app/shared/models/restaurants.interface';
import { Transportation } from 'app/shared/models/transportation.interface';
import { AccommodationService } from '../add-ads/services/accommodation.service';
import { ActivitiesService } from '../add-ads/services/activities.service';
import { RestaurantsService } from '../add-ads/services/restaurants.service';
import { TransportationService } from '../add-ads/services/transportation.service';
import { ImageUploadService } from 'app/shared/services/storage.service';
import { User } from 'app/shared/models/user.interface';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from 'app/shared/services/auth.service';
import { Subject, takeUntil } from 'rxjs';
import { PaymentAds, PaymentStatus, Payments } from 'app/shared/models/payments.interface';
import { environment } from 'environment/environment';
import { PaymentsService } from './services/payments.service';
import { UserService } from 'app/shared/services/user.service';
import { MatStepper } from '@angular/material/stepper';

@Component({
  selector: 'app-ads',
  templateUrl: './ads.component.html',
  styleUrls: ['./ads.component.scss']
})
export class AdsComponent implements OnInit,OnDestroy {
  @ViewChild('stepper') private myStepper: MatStepper; // Add ViewChild to access the stepper

  isLinear = false;  // Boolean to toggle stepper mode
  adForm: FormGroup; // Form group for ad details
  categories = [     // Example categories array
    { value: 'accommodation', viewValue: 'Accommodation' },
    { value: 'activities', viewValue: 'Activities' },
    { value: 'restaurants', viewValue: 'Restaurants' },
    { value: 'transportation', viewValue: 'Transportation' }
  ];
  selectedCategory: string; // Currently selected category
  selectedFile?: File;
  termsForm: FormGroup;
  accommodationForm: FormGroup; 
  activitiesForm: FormGroup; 
  restaurantsForm: FormGroup; 
  transportationForm: FormGroup; 
  paymentForm: FormGroup;
  availableCuisines: string[] = ['Italian', 'French', 'Indian', 'Chinese', 'Japanese', 'Lebanese', 'Mediterranean', 'Steakhouse', 'American'];
  availableMeals: string[] = ['Drinks', 'Breakfast', 'Brunch', 'Lunch', 'Dinner'];
  payment: PaymentAds;
  user: User;
  handler: any;
  paymentProcessed: boolean = false;
  private _unsubscribeAll: Subject<any> = new Subject<any>();

  constructor(
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private accommodationService: AccommodationService,
    private activitiesService: ActivitiesService,
    private restaurantsService: RestaurantsService,
    private transportationService: TransportationService,
    private imageUploadService: ImageUploadService,
    private route:ActivatedRoute,
    private authService:AuthService,
    private paymentService:PaymentsService,
    private userService:UserService
  ) {}

  // Inside ngOnInit or wherever appropriate, initialize termsForm
  ngOnInit() {
    this.authService.authUser$.pipe(takeUntil(this._unsubscribeAll)).subscribe(firebaseUser => {
      console.log('classy component -> firebaseUser ->', firebaseUser);
      this.user = firebaseUser;
    });
    this.termsForm = this.fb.group({
      terms: [false, Validators.requiredTrue]
    });
    this.adForm = this.fb.group({
      Name: ['', Validators.required],
      category: ['', Validators.required],
      Link: ['', Validators.required],
      City: ['', Validators.required],
      District: ['', Validators.required],
      accommodation: this.fb.group({
        Price: ['', Validators.required],
        Nb_guests: [''],
        Nb_bedrooms: [''],
        Parking: [''],
        Wifi: [''],
        Pets: ['']
      }),
      activities: this.fb.group({
        Type: [''],
        Session_Duration: [''],
        Price: ['']
      }),
      restaurants: this.fb.group({
        Type: ['', Validators.required], // Added Type field
        Meals: this.fb.array(this.availableMeals.map(() => this.fb.control(false))),
        Price_range: [''],
        Cuisine: [[]]
      }),
      transportation: this.fb.group({
        Contact: [''],
        Public: [''],
        Price: ['']
      })
    });
    this.accommodationForm = this.adForm.get('accommodation') as FormGroup;
    this.activitiesForm = this.adForm.get('activities') as FormGroup;
    this.restaurantsForm = this.adForm.get('restaurants') as FormGroup;
    this.transportationForm = this.adForm.get('transportation') as FormGroup;

    this.adForm.get('category').valueChanges.subscribe(value => {
      this.updateCategoryForms(value); // Renamed method for clarity
    });
    
    this.handler = StripeCheckout.configure({
      key: environment.stripeKey,
      locale: 'auto',
      token: async (token) => {
        this.payment = {
          id:this.paymentService.createID(),
          token: token, // Use token.id instead of token
          amount: "100",
          bookingDate: new Date(),
          paymentStatus:PaymentStatus.ACTIVE,
          adType: this.selectedCategory, // Set the adType here
        };

        try {
          await this.userService
            .collection()
            .doc(this.user?.uid)
            .collection('payments')
            .doc(this.payment.id)
            .set(this.payment, { merge: true }).then(data => {
              this.paymentProcessed = true;
            }).finally(()=>{
              //this.stepper.next;
              this.paymentProcessed = false;
              this.myStepper.next();
            });
        } catch (error) {
          console.error('Error saving payment:', error);
        }
      },
    });
  }

  ngOnDestroy(): void {
    // Unsubscribe from all subscriptions
    this._unsubscribeAll.next(null);
    this._unsubscribeAll.complete();
  }

  updateCategoryForms(selectedCategory: string): void {
    const categories = ['accommodation', 'activities', 'restaurants', 'transportation'];
    
    categories.forEach(cat => {
      if (cat === selectedCategory) {
        this.adForm.get(cat).enable();
      } else {
        this.adForm.get(cat).disable();
      }
    });
  }

  get mealsArray() {
    return this.restaurantsForm.get('Meals') as FormArray;
  }
  onFileSelected(event: Event) {
    const element = event.currentTarget as HTMLInputElement;
    let files: FileList | null = element.files;
    if (files && files.length > 0) {
      this.selectedFile = files[0];
    }
  }

  onCategorySelected(event: MatSelectChange): void {
    this.selectedCategory = event.value;
    console.log(" this.selectedCategory", this.selectedCategory)
    this.updateCategoryForms(this.selectedCategory);
  }

  toggleCuisine(cuisine: string): void {
    const cuisines = this.restaurantsForm.get('Cuisine').value as string[];
    const index = cuisines.indexOf(cuisine);
    if (index >= 0) {
      cuisines.splice(index, 1);
    } else {
      cuisines.push(cuisine);
    }
    this.restaurantsForm.get('Cuisine').setValue(cuisines);
  }


  submitAd() {
    if (this.adForm.valid && this.selectedFile) {
      const file: File = this.selectedFile;
      const path = `${this.selectedCategory}/${new Date().getTime()}_${file.name}`;
      this.imageUploadService.uploadImage(file, path).subscribe({
        next: (downloadURL) => {
          if (this.selectedCategory === 'accommodation') {
            const accommodationData: Partial<Accommodations> = this.extractAccommodationData(downloadURL);
            this.saveAccommodationData(accommodationData);
          } else if (this.selectedCategory === 'activities') {
            const activitiesData: Partial<Activities> = this.extractActivitiesData(downloadURL);
            this.saveActivitiesData(activitiesData);
          } else if (this.selectedCategory === 'restaurants') {
            const restaurantData: Partial<Restaurants> = this.extractRestaurantData(downloadURL);
            this.saveRestaurantData(restaurantData);
          }
          else if (this.selectedCategory === 'transportation') {
            const transportationData: Partial<Transportation> = this.extractTransportationData(downloadURL);
            this.saveTransportationData(transportationData);
          }
        },
        error: (error) => {
          console.error('Error uploading file: ', error);
          this.snackBar.open('Failed to upload image', 'Close', { duration: 3000 });
        }
      });
    } else {
      this.snackBar.open('Please complete the form and select an image', 'Close', { duration: 3000 });
    }
  }
  saveAccommodationData(data: Partial<Accommodations>) {
    this.accommodationService.add(data as Accommodations).subscribe({
      next: (docRef) => {
        const updatedData: Accommodations = { ...data, id: docRef.id } as Accommodations;
        this.accommodationService.update(docRef.id, updatedData).subscribe({
          next: () => {
            console.log('Document added with ID:', docRef.id);
            this.snackBar.open('Accommodation added successfully!', 'Close', { duration: 3000 });
            this.adForm.reset();
            this.selectedFile = undefined;
          },
          error: (error) => {
            console.error('Error updating document ID: ', error);
            this.snackBar.open('Error adding accommodation', 'Close', { duration: 3000 });
          }
        });
      },
      error: (error) => {
        console.error('Error adding document: ', error);
        this.snackBar.open('Error adding accommodation', 'Close', { duration: 3000 });
      }
    });
  }

  saveActivitiesData(data: Partial<Activities>) {
    this.activitiesService.add(data as Activities).subscribe({
      next: (docRef) => {
        const updatedData: Activities = { ...data, id: docRef.id } as Activities;
        this.activitiesService.update(docRef.id, updatedData).subscribe({
          next: () => {
            console.log('Document added with ID:', docRef.id);
            this.snackBar.open('Activity added successfully!', 'Close', { duration: 3000 });
            this.adForm.reset();
            this.selectedFile = undefined;
          },
          error: (error) => {
            console.error('Error updating document ID: ', error);
            this.snackBar.open('Error adding activity', 'Close', { duration: 3000 });
          }
        });
      },
      error: (error) => {
        console.error('Error adding document: ', error);
        this.snackBar.open('Error adding activity', 'Close', { duration: 3000 });
      }
    });
  }

  saveRestaurantData(data: Partial<Restaurants>) {
    this.restaurantsService.add(data as Restaurants).subscribe({
      next: (docRef) => {
        const updatedData: Restaurants = { ...data, id: docRef.id } as Restaurants;
        this.restaurantsService.update(docRef.id, updatedData).subscribe({
          next: () => {
            console.log('Document added with ID:', docRef.id);
            this.snackBar.open('Restaurant added successfully!', 'Close', { duration: 3000 });
            this.adForm.reset();
            this.selectedFile = undefined;
          },
          error: (error) => {
            console.error('Error updating document ID: ', error);
            this.snackBar.open('Error adding restaurant', 'Close', { duration: 3000 });
          }
        });
      },
      error: (error) => {
        console.error('Error adding document: ', error);
        this.snackBar.open('Error adding restaurant', 'Close', { duration: 3000 });
      }
    });
  }
  saveTransportationData(data: Partial<Transportation>) {
    this.transportationService.add(data as Transportation).subscribe({
      next: (docRef) => {
        const updatedData: Transportation = { ...data, id: docRef.id } as Transportation;
        this.transportationService.update(docRef.id, updatedData).subscribe({
          next: () => {
            console.log('Document added with ID:', docRef.id);
            this.snackBar.open('Transportation added successfully!', 'Close', { duration: 3000 });
            this.adForm.reset();
            this.selectedFile = undefined;
          },
          error: (error) => {
            console.error('Error updating document ID: ', error);
            this.snackBar.open('Error adding transportation', 'Close', { duration: 3000 });
          }
        });
      },
      error: (error) => {
        console.error('Error adding document: ', error);
        this.snackBar.open('Error adding transportation', 'Close', { duration: 3000 });
      }
    });
  }

  extractAccommodationData(downloadURL: string): Partial<Accommodations> {
    return {
      Name: this.adForm.get('Name').value,
      City: this.adForm.get('City').value,
      District: this.adForm.get('District').value,
      Nb_guests: Number(this.adForm.get(['accommodation', 'Nb_guests']).value),
      Nb_bedrooms: Number(this.adForm.get(['accommodation', 'Nb_bedrooms']).value),
      Image: downloadURL,
      Link: this.adForm.get('Link').value,
      Pets: Boolean(this.adForm.get(['accommodation', 'Pets']).value),
      Wifi: Boolean(this.adForm.get(['accommodation', 'Wifi']).value),
      Parking: Boolean(this.adForm.get(['accommodation', 'Parking']).value),
      Price: Number(this.adForm.get(['accommodation', 'Price']).value),
      isFavorite: false,  // Default value
      published: false,    // Default value
    };
  }

  extractActivitiesData(downloadURL: string): Partial<Activities> {
    return {
      Place: this.adForm.get('Name').value,
      City: this.adForm.get('City').value,
      District: this.adForm.get('District').value,
      Price: Number(this.adForm.get(['activities', 'Price']).value),
      Session_Duration: Number(this.adForm.get(['activities', 'Session_Duration']).value),
      Link: this.adForm.get('Link').value,
      Type: this.adForm.get(['activities', 'Type']).value,
      Activity: this.adForm.get('Name').value,
      Image: downloadURL,
      isFavorite: false,
      published: false,
    };
  }

  extractRestaurantData(downloadURL: string): Partial<Restaurants> {
    const meals = this.availableMeals.filter((meal, index) => this.mealsArray.at(index).value);
    return {
      Name: this.adForm.get('Name').value,
      City: this.adForm.get('City').value,
      District: this.adForm.get('District').value,
      Meals: meals,
      Price_range: this.restaurantsForm.get('Price_range').value,
      Cuisine: this.restaurantsForm.get('Cuisine').value,
      Link: this.adForm.get('Link').value,
      Type: this.restaurantsForm.get('Type').value,
      Image: downloadURL,
      isFavorite: false,  // Default value
      published: false,     // Default value
    };
}
extractTransportationData(downloadURL: string): Partial<Transportation> {
  return {
    Name: this.adForm.get('Name').value,
    Contact: this.transportationForm.get('Contact').value,
    Public: this.transportationForm.get('Public').value,
    Price: this.transportationForm.get('Price').value,
    Link: this.adForm.get('Link').value,
    Image: downloadURL,
    isFavorite: false,  // Default value
    published: false,     // Default value
  };
}

handlePayment(event: Event) {
  event.preventDefault();
  console.log("this.selected",this.selectedCategory)
  this.handler.open({
    name: 'Payment',
    description: 'Pay for you selected Ad',
    amount: 100* 100, // Stripe expects amount in cents
    email: this.user.email,
  });
}

@HostListener('window:popstate')
onPopstate() {
  this.handler.close();
}

}
