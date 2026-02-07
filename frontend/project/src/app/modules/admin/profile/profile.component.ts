import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { Storage } from '@angular/fire/storage';
import { NgForm, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { fuseAnimations } from '@fuse/animations';
import { RoleTypeOptions, User } from 'app/shared/models/user.interface';
import { AuthService } from 'app/shared/services/auth.service';
import { ImageUploadService } from 'app/shared/services/storage.service';
import { UserService } from 'app/shared/services/user.service';
import { Subject, debounceTime, switchMap, takeUntil, tap } from 'rxjs';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
  animations: fuseAnimations,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileComponent implements OnInit {
  @ViewChild('userNgForm') userNgForm: NgForm;

  userForm: UntypedFormGroup;
  selectedFile: File = null;
  user:User;
  userDetected:User;
  private _unsubscribeAll: Subject<any> = new Subject<any>();
  updating: boolean;
  deleting:boolean;
  roleTypeOptions = RoleTypeOptions;
  isValidCertificate:boolean;
  deletingCertificate: boolean;
  uploadLogo:boolean;

  constructor(public userService:UserService,
              private route: ActivatedRoute,
              private _changeDetectorRef: ChangeDetectorRef,
              private http: HttpClient,
              private router:Router,
              private matSnackbar: MatSnackBar,
              public formBuilder: UntypedFormBuilder,
              public storageService:ImageUploadService,
              public authService:AuthService
  ){}

  ngOnInit(): void {
    this.user = this.route.snapshot?.data?.profileRoslver as User;
    console.log("user is :",this.user);

     // Create the form
     this.userForm = this.formBuilder.group({
      uid:this.user?.uid,
      role: this.formBuilder.control(this.user?.role || RoleTypeOptions.TOURIST),
      profilePicture:this.user?.profilePicture,
      firstName:this.user?.firstName,
      lastName:this.user?.lastName,
      displayName:this.user?.displayName,
      email:this.user?.email,
      phone:this.user?.phone,
      address:this.formBuilder.group({
        country:this.user?.address?.country,
        city:this?.user?.address?.city
      }),
      isValidCertificate:this.user?.isValidCertificate,
      guiderCertificateName:[this.user?.guiderCertificateName,[Validators.required]],
      guiderCertificateURL:this.user?.guiderCertificateURL
    });

    this.listenOnValueChanges();
    console.log("this.user in da form",this.userForm.value);

    this.authService.authUser$.subscribe(user => {
      if (!user) {
        // If user is logged out, navigate to home
        this.router.navigate(['/home']);
      }
    });
    
  }

  uploadImage(event: any, user: User) {
    const file = event.target.files[0];
    if (file) {
      this.uploadLogo=true;
      this.matSnackbar.open('Uploading...Please wait!', 'OK', { duration: 3000 });
      this.storageService.uploadImage(file, `images/${user.uid}`).subscribe({
        next: (imageUrl: string) => {
          //this.user.profilePicture=imageUrl;
          this.userForm.patchValue({ profilePicture: imageUrl });
          console.log('Image uploaded and form updated:', imageUrl);
          this.uploadLogo=false;
        },
        error: (error) => {
          console.error('Error uploading image:', error);
          this.uploadLogo=false;
        }
      });
    }
  }

  delete() {
    if (!this.user.profilePicture) {
        this.matSnackbar.open('No image to delete.', 'OK', { duration: 3000 });
        return;
    }
    const imageUrl = this.user.profilePicture;
    this.deleting = true; // to show a spinner or disable button

    this.storageService.deleteImage(imageUrl).subscribe({
        next: () => {
            //this.user.profilePicture = null; // Assuming default image is handled in the UI
            this.userForm.patchValue({ profilePicture: null });
            this.matSnackbar.open('Image deleted successfully.', 'OK', { duration: 3000 });
            this.deleting = false;
        },
        error: (error) => {
            console.error('Error deleting image:', error);
            this.matSnackbar.open('Failed to delete image.', 'OK', { duration: 3000 });
            this.deleting = false;
        }
    });
  }


  listenOnChanges(event){
    console.log('event',event)
    this._changeDetectorRef.markForCheck();
    this._changeDetectorRef.detectChanges();
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (!file) {
      this.matSnackbar.open('No file selected.', 'OK', { duration: 3000 });
      return; // No file selected
    }
    if (file) {
      this.userForm.patchValue({ guiderCertificateName: file.name });
      this.selectedFile = file;
      this._changeDetectorRef.markForCheck();
      this._changeDetectorRef.detectChanges();

  } else {
      this.userForm.patchValue({ guiderCertificateName: null });
      this._changeDetectorRef.markForCheck();
      this._changeDetectorRef.detectChanges();
  }
  }

  onUpload() {
    // if (!this.selectedFile || !this.userForm.get('guiderCertificateName').value) {
    if (!this.selectedFile || !this.user.guiderCertificateName) {
      this.matSnackbar.open('No file selected.', 'OK', { duration: 3000 });
      return;
    }
    const formData = new FormData();
    formData.append('file', this.selectedFile, this.selectedFile.name);
    this.http.post('http://localhost:5000/predict', formData).subscribe(
      (response) => {
        console.log(response);
        if(response.toString()==='CertificateCourse'){
          console.log("its real");
          this.matSnackbar.open('Certificate uploaded successfully.', 'OK', { duration: 3000 });
          this.storageService.uploadImage(this.selectedFile, `certificates/${this.user?.uid}`).subscribe({
            next: (imageUrl: string) => {
              this.userForm.patchValue({ guiderCertificateName: this.selectedFile.name });
              this.userForm.patchValue({ guiderCertificateURL: imageUrl });
              this.userForm.patchValue({ isValidCertificate: true });
              this.isValidCertificate=true;
              console.log('Image uploaded and form updated:', imageUrl);
              this._changeDetectorRef.markForCheck();
              this._changeDetectorRef.detectChanges();
            },
            error: (error) => {
              console.error('Error uploading image:', error);
            }
          });
        }else{
          this.matSnackbar.open('The uploaded certificate is not valid', 'OK', { duration: 3000 });
          console.log("its not a valid certificate")
          this.isValidCertificate=false;
          this.userForm.patchValue({ guiderCertificateName: null});
          this.userForm.patchValue({ isValidCertificate: false });
          this.userForm.patchValue({ guiderCertificateURL: null });
          this._changeDetectorRef.markForCheck();
          this._changeDetectorRef.detectChanges();
        }
      },
      (error) => {
        console.error('Error:', error);
      }
    );
  }



  listenOnValueChanges(){
    this.userForm.valueChanges .pipe(
      tap((value) => {
        this.user=value;
          console.log("updated form",value);
          console.log("updated form", this.user);
      }),
      debounceTime(300),
      takeUntil(this._unsubscribeAll),
  )
  .subscribe((value) => {
      this._changeDetectorRef.markForCheck();
  });
  }


  saveUser(){
    if (this.userForm.invalid && this.user?.role===this.roleTypeOptions.GUIDER && !this.user?.isValidCertificate) {
      this.userForm.markAllAsTouched();
      this.matSnackbar.open('Upload a valid certificate to proceed!', 'OK', {duration: 5000});
      return;
    }
   
    this.updating = true;
    this.userForm.disable();

    const data: Partial<User> = this.userForm.getRawValue() as User;
    if(data.role===this.roleTypeOptions.TOURIST){
      data.guiderCertificateName=null;
      data.guiderCertificateURL=null;
      data.isValidCertificate=null;
    }

    this.userService
    .doc(data.uid)
    .update(data)
    .then(() => {
        this.matSnackbar.open('Profile updated successfully!', 'OK', {duration: 5000});
    })
    .catch((err) => {
        //console.error(errorUpdatingTaskMessage, err);
        this.matSnackbar.open('Error updating user' + err, 'OK', {duration: 5000});
    }).finally(() => {
    this.userForm.enable();
    this.updating = false;
    this.router.navigate(['/home']);
  });
    console.log("form data",data);
  }

  removeCertificate():void{
    if (!this.userForm.get('guiderCertificateName').value) {
      this.matSnackbar.open('No certificate to delete.', 'OK', { duration: 3000 });
      return;
    }
    if(!this.isValidCertificate){
      this.userForm.patchValue({ guiderCertificateName: null });
      this.userForm.patchValue({ guiderCertificateURL: null });
      return;
    }

  const imageUrl = this.user.guiderCertificateURL;
  this.deletingCertificate = true; // to show a spinner or disable button

  this.storageService.deleteImage(imageUrl).subscribe({
      next: () => {
          this.userForm.patchValue({ guiderCertificateName: null });
          this.userForm.patchValue({ guiderCertificateURL: null });
          
          this.deletingCertificate = false;
          this._changeDetectorRef.markForCheck();
          this._changeDetectorRef.detectChanges();
          this.matSnackbar.open('Certificate deleted successfully.', 'OK', { duration: 3000 });
      },
      error: (error) => {
          console.error('Error deleting Certificate:', error);
          this.matSnackbar.open('Failed to delete Certificate.', 'OK', { duration: 3000 });
          this.deletingCertificate = false;
          this._changeDetectorRef.markForCheck();
          this._changeDetectorRef.detectChanges();
      }
  });
  }

}
