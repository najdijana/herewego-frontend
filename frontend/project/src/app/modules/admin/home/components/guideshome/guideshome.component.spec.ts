import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuideshomeComponent } from './guideshome.component';

describe('GuideshomeComponent', () => {
  let component: GuideshomeComponent;
  let fixture: ComponentFixture<GuideshomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GuideshomeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GuideshomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
