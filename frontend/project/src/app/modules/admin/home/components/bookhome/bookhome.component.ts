import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { AuthService } from 'app/shared/services/auth.service';

@Component({
  selector: 'app-bookhome',
  templateUrl: './bookhome.component.html',
  styleUrls: ['./bookhome.component.scss']
})
export class BookhomeComponent implements OnInit {
  constructor(private auth:AuthService,private snackBar: MatSnackBar,private router:Router){}
  ngOnInit(): void {
    
  }

  ads(){
    if(!this.auth.authUser){
      this.snackBar.open('Please log in or register to proceed! ', 'Close', { duration: 3000 });
    }
    else{
      this.router.navigate(['/ads'])
    }
  }

}
