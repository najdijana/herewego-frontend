import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TopdestnorthComponent } from './topdestnorth.component';

describe('TopdestnorthComponent', () => {
  let component: TopdestnorthComponent;
  let fixture: ComponentFixture<TopdestnorthComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TopdestnorthComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopdestnorthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
