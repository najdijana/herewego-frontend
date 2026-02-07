import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Accommodations } from 'app/shared/models/accommodations.interface';
import { Activities } from 'app/shared/models/activities.interface';
import { Restaurants } from 'app/shared/models/restaurants.interface';
import { Transportation } from 'app/shared/models/transportation.interface';
import { AccommodationService } from '../add-ads/services/accommodation.service';
import { ActivitiesService } from '../add-ads/services/activities.service';
import { RestaurantsService } from '../add-ads/services/restaurants.service';
import { TransportationService } from '../add-ads/services/transportation.service';

@Component({
  selector: 'app-pending-ads',
  templateUrl: './pending-ads.component.html',
  styleUrls: ['./pending-ads.component.scss']
})
export class PendingAdsComponent implements OnInit {
  restaurantDataSource = new MatTableDataSource<Restaurants>([]);
  activityDataSource = new MatTableDataSource<Activities>([]);
  accommodationDataSource = new MatTableDataSource<Accommodations>([]);
  transportationDataSource = new MatTableDataSource<Transportation>([]);
  toggledElements: { [id: string]: boolean } = {};


  accommodationDisplayedColumns: string[] = ['Name', 'City', 'District', 'Nb_guests', 'Nb_bedrooms', 'Price', 'Image', 'Link', 'Pets', 'Wifi', 'Parking', 'Published'];
  activityDisplayedColumns: string[] = ['Place', 'District', 'Price', 'Session_Duration', 'Link', 'City', 'Type', 'Activity', 'Image', 'Published'];
  restaurantDisplayedColumns: string[] = ['Name', 'District', 'Price_range', 'Meals', 'Link', 'City', 'Cuisine', 'Type', 'Image', 'Published'];
  transportationDisplayedColumns: string[] = ['Name', 'Contact', 'Public', 'Image', 'Price', 'Link', 'Published'];

  constructor(
    private accommodationService: AccommodationService,
    private activitiesService: ActivitiesService,
    private restaurantsService: RestaurantsService,
    private transportationService: TransportationService
  ) {}

  ngOnInit(): void {
    this.fetchData();
  }

  private fetchData() {
    this.accommodationService.getCollectionByField('published', false).subscribe(data => {
      this.accommodationDataSource.data = data;
    });

    this.activitiesService.getCollectionByField('published', false).subscribe(data => {
      this.activityDataSource.data = data;
    });

    this.restaurantsService.getCollectionByField('published', false).subscribe(data => {
      this.restaurantDataSource.data = data;
    });

    this.transportationService.getCollectionByField('published', false).subscribe(data => {
      console.log('Transportation data:', data); // Debugging log
      this.transportationDataSource.data = data;
    });
  }

  
  onToggleChange(element: any) {
    element.published = !element.published;
    this.toggledElements[element.id] = element.published;
    console.log('Toggle changed:', element.id, element.published);
  }

  saveChanges() {
    const updatePromises = [];

    // Update Restaurants
    this.restaurantDataSource.data.forEach((element: any) => {
      if (this.toggledElements[element.id] !== undefined) {
        updatePromises.push(this.restaurantsService.update(element.id, { published: this.toggledElements[element.id] }).toPromise());
      }
    });

    // Update Activities
    this.activityDataSource.data.forEach((element: any) => {
      if (this.toggledElements[element.id] !== undefined) {
        updatePromises.push(this.activitiesService.update(element.id, { published: this.toggledElements[element.id] }).toPromise());
      }
    });

    // Update Accommodations
    this.accommodationDataSource.data.forEach((element: any) => {
      if (this.toggledElements[element.id] !== undefined) {
        updatePromises.push(this.accommodationService.update(element.id, { published: this.toggledElements[element.id] }).toPromise());
      }
    });

    // Update Transportation
    this.transportationDataSource.data.forEach((element: any) => {
      if (this.toggledElements[element.id] !== undefined) {
        updatePromises.push(this.transportationService.update(element.id, { published: this.toggledElements[element.id] }).toPromise());
      }
    });

    // Execute all updates and refresh data
    Promise.all(updatePromises).then(() => {
      console.log('All changes saved successfully.');
      this.fetchData();
    }).catch(error => {
      console.error('Error saving changes:', error);
    });
  }
}
