import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ImageUploadService } from 'app/shared/services/storage.service';
import { TopDest } from 'app/shared/models/topdest.interface';
import { TopDestService } from './service/topdest.service';

@Component({
  selector: 'app-add-top-destination',
  templateUrl: './add-top-destination.component.html',
  styleUrls: ['./add-top-destination.component.scss']
})
export class AddTopDestinationComponent implements OnInit {
  destinationForm: FormGroup;
  selectedFile?: File;

  constructor(
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private topDestService: TopDestService,
    private imageUploadService: ImageUploadService
  ) {}

  ngOnInit() {
    this.destinationForm = this.fb.group({
      Name: ['', Validators.required],
      Activity: ['', Validators.required],
      Governate: ['', Validators.required],
      City: ['', Validators.required],
      OpenningHours: [''],
      Phone: [''],
      Image: [null]
    });
  }

  onSubmit() {
    if (this.destinationForm.valid && this.selectedFile) {
      const file: File = this.selectedFile;
      const path = `topdestinations/${new Date().getTime()}_${file.name}`;
      this.imageUploadService.uploadImage(file, path).subscribe({
        next: (downloadURL) => {
          const destinationData: Partial<TopDest> = this.extractDestinationData(downloadURL);
          this.saveDestinationData(destinationData);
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

  extractDestinationData(downloadURL: string): Partial<TopDest> {
    return {
      Name: this.destinationForm.get('Name').value,
      Activity: this.destinationForm.get('Activity').value,
      Governate: this.destinationForm.get('Governate').value,
      City: this.destinationForm.get('City').value,
      OpenningHours: this.destinationForm.get('OpenningHours').value,
      Phone: this.destinationForm.get('Phone').value,
      Image: downloadURL,
      isFavorite: false,
      published: true
    };
  }

  saveDestinationData(data: Partial<TopDest>) {
    this.topDestService.add(data as TopDest).subscribe({
      next: (docRef) => {
        const updatedData: TopDest = { ...data, id: docRef.id } as TopDest;
        this.topDestService.update(docRef.id, updatedData).subscribe({
          next: () => {
            console.log('Document added with ID:', docRef.id);
            this.snackBar.open('Top Destination added successfully!', 'Close', { duration: 3000 });
            this.destinationForm.reset();
            this.selectedFile = undefined;
          },
          error: (error) => {
            console.error('Error updating document ID: ', error);
            this.snackBar.open('Error adding top destination', 'Close', { duration: 3000 });
          }
        });
      },
      error: (error) => {
        console.error('Error adding document: ', error);
        this.snackBar.open('Error adding top destination', 'Close', { duration: 3000 });
      }
    });
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      if (file.type === 'image/jpeg' || file.type === 'image/png') {
        this.selectedFile = file;
        console.log('File is acceptable:', file);
      } else {
        console.error('Unsupported file type:', file.type);
        this.snackBar.open('Unsupported file type. Please upload a JPEG or PNG image.', 'Close', { duration: 3000 });
      }
    }
  }
}
