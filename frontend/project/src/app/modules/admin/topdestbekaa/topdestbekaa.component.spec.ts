import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopdestbekaaComponent } from './topdestbekaa.component';

describe('TopdestbekaaComponent', () => {
  let component: TopdestbekaaComponent;
  let fixture: ComponentFixture<TopdestbekaaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TopdestbekaaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopdestbekaaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
