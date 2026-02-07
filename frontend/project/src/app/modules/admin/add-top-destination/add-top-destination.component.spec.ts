import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddTopDestinationComponent } from './add-top-destination.component';

describe('AddTopDestinationComponent', () => {
  let component: AddTopDestinationComponent;
  let fixture: ComponentFixture<AddTopDestinationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddTopDestinationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddTopDestinationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
