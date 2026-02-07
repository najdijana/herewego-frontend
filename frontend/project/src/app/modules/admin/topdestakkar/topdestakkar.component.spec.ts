import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TopdestakkarComponent } from './topdestakkar.component';

describe('TopdestakkarComponent', () => {
  let component: TopdestakkarComponent;
  let fixture: ComponentFixture<TopdestakkarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TopdestakkarComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopdestakkarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
