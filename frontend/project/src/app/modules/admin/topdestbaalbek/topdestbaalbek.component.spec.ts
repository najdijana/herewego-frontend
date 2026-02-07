import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopdestbaalbekComponent } from './topdestbaalbek.component';

describe('TopdestbaalbekComponent', () => {
  let component: TopdestbaalbekComponent;
  let fixture: ComponentFixture<TopdestbaalbekComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TopdestbaalbekComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopdestbaalbekComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
