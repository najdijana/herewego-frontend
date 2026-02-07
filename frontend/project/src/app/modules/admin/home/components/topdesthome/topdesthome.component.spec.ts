import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopdesthomeComponent } from './topdesthome.component';

describe('TopdesthomeComponent', () => {
  let component: TopdesthomeComponent;
  let fixture: ComponentFixture<TopdesthomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TopdesthomeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopdesthomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
