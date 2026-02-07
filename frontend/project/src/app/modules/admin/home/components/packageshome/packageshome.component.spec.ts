import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackageshomeComponent } from './packageshome.component';

describe('PackageshomeComponent', () => {
  let component: PackageshomeComponent;
  let fixture: ComponentFixture<PackageshomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PackageshomeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PackageshomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
