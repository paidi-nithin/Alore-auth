import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaveCouponComponent } from './save-coupon.component';

describe('SaveCouponComponent', () => {
  let component: SaveCouponComponent;
  let fixture: ComponentFixture<SaveCouponComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SaveCouponComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SaveCouponComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
