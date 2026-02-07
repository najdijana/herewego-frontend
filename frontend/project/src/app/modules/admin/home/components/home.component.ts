import { Component, OnDestroy, OnInit } from '@angular/core';
import {FuseAlertService} from '@fuse/components/alert-old';
import { AuthService } from 'app/shared/services/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  providers: [FuseAlertService],

})
export class HomeComponent implements OnInit, OnDestroy {
  var:any;
  constructor(public auth : AuthService,){

  }
  ngOnInit(): void {
   console.log('ngOnInit');
  }
  ngOnDestroy(): void {
    console.log('ngOnDestroy');
  }

}
