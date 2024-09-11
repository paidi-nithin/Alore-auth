import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidateCardDetailsComponent } from './validate-card-details.component';

describe('ValidateCardDetailsComponent', () => {
  let component: ValidateCardDetailsComponent;
  let fixture: ComponentFixture<ValidateCardDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ValidateCardDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ValidateCardDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
