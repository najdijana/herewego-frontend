import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ImageUploadService } from 'app/shared/services/storage.service';
import { Packages, Plan, Todo, Inclusions, City } from 'app/shared/models/packages.interface';
import { PackageService } from '../packages/service/package.service';
import { forkJoin, from, Observable, Subject } from 'rxjs';
import { switchMap, takeUntil } from 'rxjs/operators';
import { AuthService } from 'app/shared/services/auth.service';
import { RoleTypeOptions, User } from 'app/shared/models/user.interface';

@Component({
  selector: 'app-add-packages',
  templateUrl: './add-packages.component.html',
  styleUrls: ['./add-packages.component.scss']
})
export class AddPackagesComponent implements OnInit {
  packageForm: FormGroup;
  selectedFile?: File;
  galleryFiles: File[] = [];
  user:User;
  role:string;
  private _unsubscribeAll: Subject<any> = new Subject<any>();

  constructor(
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private packageService: PackageService,
    private imageUploadService: ImageUploadService,
    private authService:AuthService,

  ) {}

  ngOnInit() {
    this.authService.firestoreUser$.pipe(takeUntil(this._unsubscribeAll)).subscribe(firebaseUser => {
      this.user = firebaseUser;
    });

    this.packageForm = this.fb.group({
      packageName: ['', Validators.required],
      categorie: [''],
      budget: ['', Validators.min(0)],
      days: ['', [Validators.required, Validators.min(1)]],
      description: [''],
      city: this.fb.group({
        name: [''],
        longitude: [''],
        latitude: ['']
      }),
      plan: this.fb.array([]),
      exclusions: this.fb.array([]),
      inclusions: this.fb.array([]),
      gallery: this.fb.array([]),
      startDate: ['', Validators.required],
      image: ['']
    });

  }

  get exclusions(): FormArray {
    return this.packageForm.get('exclusions') as FormArray;
  }

  get inclusions(): FormArray {
    return this.packageForm.get('inclusions') as FormArray;
  }

  get gallery(): FormArray {
    return this.packageForm.get('gallery') as FormArray;
  }

  get plans(): FormArray {
    return this.packageForm.get('plan') as FormArray;
  }

  getTodos(planIndex: number): FormArray {
    return this.plans.at(planIndex).get('todo') as FormArray;
  }

  addExclusion() {
    const exclusionGroup = this.fb.group({
      title: ['', Validators.required],
      details: ['', Validators.required]
    });
    this.exclusions.push(exclusionGroup);
  }

  addInclusion() {
    const inclusionGroup = this.fb.group({
      title: ['', Validators.required],
      details: ['', Validators.required]
    });
    this.inclusions.push(inclusionGroup);
  }

  addGallery() {
    if (this.gallery.length < 8) {
      const image = this.fb.group({
        file: ['', Validators.required]
      });
      this.gallery.push(image);
    }
  }

  removeGalleryImage(index: number) {
    this.gallery.removeAt(index);
    this.galleryFiles.splice(index, 1);
  }

  addPlan() {
    if (this.plans.length < this.packageForm.get('days').value) {
      const plan = this.fb.group({
        day: ['', Validators.required],
        title: ['', Validators.required],
        todo: this.fb.array([])
      });
      this.plans.push(plan);
    }
  }

  addTodoToPlan(planIndex: number) {
    const todo = this.fb.group({
      description: ['', Validators.required],
      longitude: ['', Validators.required],
      latitude: ['', Validators.required]
    });
    this.getTodos(planIndex).push(todo);
  }

  removePlan(planIndex: number) {
    this.plans.removeAt(planIndex);
  }

  removeTodoFromPlan(planIndex: number, todoIndex: number) {
    this.getTodos(planIndex).removeAt(todoIndex);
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

  onFileSelected2(event: any, index: number) {
    const file: File = event.target.files[0];
    if (file) {
      if (file.type === 'image/jpeg' || file.type === 'image/png') {
        this.gallery.at(index).get('file').setValue(file);
        this.galleryFiles[index] = file;
      } else {
        console.error('Unsupported file type:', file.type);
        this.snackBar.open('Unsupported file type. Please upload a JPEG or PNG image.', 'Close', { duration: 3000 });
      }
    }
  }

  uploadImages(): Observable<string[]> {
    const uploads: Observable<string>[] = this.galleryFiles.map((file, index) => {
      const path = `packages/gallery/${new Date().getTime()}_${file.name}`;
      return this.imageUploadService.uploadImage(file, path);
    });

    return forkJoin(uploads);
  }

  onSubmit() {
    // if(this.uset)
    if (this.packageForm.valid && this.selectedFile) {
      const file: File = this.selectedFile;
      const path = `packages/${new Date().getTime()}_${file.name}`;
      this.imageUploadService.uploadImage(file, path).pipe(
        switchMap((downloadURL) => {
          const packageData: Packages = this.extractPackageData(downloadURL);
          return this.uploadImages().pipe(
            switchMap((galleryURLs) => {
              packageData.gallery = galleryURLs;
              return this.savePackageData(packageData);
            })
          );
        })
      ).subscribe({
        next: () => {
          this.snackBar.open('Package added successfully!', 'Close', { duration: 3000 });
          this.packageForm.reset();
          this.selectedFile = undefined;
          this.galleryFiles = [];
        },
        error: (error) => {
          console.error('Error adding package: ', error);
          this.snackBar.open('Failed to add package', 'Close', { duration: 3000 });
        }
      });
    } else {
      this.snackBar.open('Please complete the form and select an image', 'Close', { duration: 3000 });
    }
  }

  extractPackageData(downloadURL: string): Packages {
    const city: City = this.packageForm.get('city').value;
    const plans: Plan[] = this.plans.value;
    const inclusions: Inclusions[] = this.inclusions.value;
    const exclusions: Inclusions[] = this.exclusions.value;
    return {
      packageName: this.packageForm.get('packageName').value,
      categorie: [this.packageForm.get('categorie').value],
      budget: this.packageForm.get('budget').value,
      days: this.packageForm.get('days').value,
      description: this.packageForm.get('description').value,
      city,
      plan: plans,
      inclusions,
      exclusions,
      gallery: [],
      image: downloadURL,
      startDate: this.packageForm.get('startDate').value,
      createdBy: this.user?.role==RoleTypeOptions.ADMIN?'ADMIN':'GUIDER'
    };
  }

  savePackageData(data: Packages): Observable<void> {
    return this.packageService.add(data).pipe(
      switchMap((docRef) => {
        const updatedData: Packages = { ...data, id: docRef.id };
        return this.packageService.update(docRef.id, updatedData);
      })
    );
  }
}
