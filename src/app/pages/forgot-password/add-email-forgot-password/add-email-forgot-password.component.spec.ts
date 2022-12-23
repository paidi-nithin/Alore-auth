import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEmailForgotPasswordComponent } from './add-email-forgot-password.component';

describe('AddEmailForgotPasswordComponent', () => {
  let component: AddEmailForgotPasswordComponent;
  let fixture: ComponentFixture<AddEmailForgotPasswordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddEmailForgotPasswordComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddEmailForgotPasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
