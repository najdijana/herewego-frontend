import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepshomeComponent } from './stepshome.component';

describe('StepshomeComponent', () => {
  let component: StepshomeComponent;
  let fixture: ComponentFixture<StepshomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StepshomeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StepshomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
