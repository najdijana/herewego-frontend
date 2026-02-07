import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TopdestmlComponent } from './topdestml.component';

describe('TopdestmlComponent', () => {
  let component: TopdestmlComponent;
  let fixture: ComponentFixture<TopdestmlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TopdestmlComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopdestmlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
