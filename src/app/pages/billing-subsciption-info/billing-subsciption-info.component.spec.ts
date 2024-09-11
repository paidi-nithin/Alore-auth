import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BillingSubsciptionInfoComponent } from './billing-subsciption-info.component';

describe('BillingSubsciptionInfoComponent', () => {
  let component: BillingSubsciptionInfoComponent;
  let fixture: ComponentFixture<BillingSubsciptionInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BillingSubsciptionInfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BillingSubsciptionInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
