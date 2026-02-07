import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TopdestjbeilComponent } from './topdestjbeil.component';

describe('TopdestjbeilComponent', () => {
  let component: TopdestjbeilComponent;
  let fixture: ComponentFixture<TopdestjbeilComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TopdestjbeilComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopdestjbeilComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
