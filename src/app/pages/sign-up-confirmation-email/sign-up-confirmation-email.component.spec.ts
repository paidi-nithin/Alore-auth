import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignUpConfirmationEmailComponent } from './sign-up-confirmation-email.component';

describe('SignUpConfirmationEmailComponent', () => {
  let component: SignUpConfirmationEmailComponent;
  let fixture: ComponentFixture<SignUpConfirmationEmailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SignUpConfirmationEmailComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SignUpConfirmationEmailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
