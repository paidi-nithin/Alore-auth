import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BillingWithoutSubscriptionComponent } from './billing-without-subscription.component';

describe('BillingWithoutSubscriptionComponent', () => {
  let component: BillingWithoutSubscriptionComponent;
  let fixture: ComponentFixture<BillingWithoutSubscriptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BillingWithoutSubscriptionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BillingWithoutSubscriptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
