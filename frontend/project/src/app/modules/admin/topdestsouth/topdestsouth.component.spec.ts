import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TopdestsouthComponent } from './topdestsouth.component';

describe('TopdestsouthComponent', () => {
  let component: TopdestsouthComponent;
  let fixture: ComponentFixture<TopdestsouthComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TopdestsouthComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopdestsouthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
