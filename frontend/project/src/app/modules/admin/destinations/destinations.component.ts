import { Component, OnInit } from '@angular/core';
import { TopDestService } from '../add-top-destination/service/topdest.service';
import { Router } from '@angular/router';
import { TopDest, destination } from 'app/shared/models/topdest.interface';

@Component({
  selector: 'app-destinations',
  templateUrl: './destinations.component.html',
  styleUrls: ['./destinations.component.scss']
})
export class DestinationsComponent implements OnInit {

  dest:TopDest[];
  p: number = 1;

  constructor(private _locationService :TopDestService,private router:Router) { }

  ngOnInit(): void {
    this._locationService.collection().valueChanges().subscribe(
      (response) => {
        this.dest = response;
        console.log("dest",this.dest)
      },
      (error)=>{
        console.log(error);
      }
    );
  }
}
