import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TopdestnabatComponent } from './topdestnabat.component';

describe('TopdestnabatComponent', () => {
  let component: TopdestnabatComponent;
  let fixture: ComponentFixture<TopdestnabatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TopdestnabatComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopdestnabatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
