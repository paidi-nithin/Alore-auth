import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuccessResetPasswordComponent } from './success-reset-password.component';

describe('SuccessResetPasswordComponent', () => {
  let component: SuccessResetPasswordComponent;
  let fixture: ComponentFixture<SuccessResetPasswordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SuccessResetPasswordComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SuccessResetPasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
