import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from 'app/shared/services/auth.service';

@Component({
  selector: 'app-verify-email',
  templateUrl: './verify-email.component.html',
  styleUrls: ['./verify-email.component.scss']
})
export class VerifyEmailComponent implements OnInit {
 
  constructor(private auth : AuthService,
    private snackbar: MatSnackBar) { }

  ngOnInit(): void {
  }

  resend(){
    this.auth.resendConfirmationEmail();
  }

}
