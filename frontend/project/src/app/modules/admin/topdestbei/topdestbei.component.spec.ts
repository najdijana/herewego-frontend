import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopdestbeiComponent } from './topdestbei.component';

describe('TopdestbeiComponent', () => {
  let component: TopdestbeiComponent;
  let fixture: ComponentFixture<TopdestbeiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TopdestbeiComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopdestbeiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
