import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControlStatus, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IPasswordValidator } from 'src/app/interface/password-validator';
import { AuthService } from 'src/app/service/auth.service';
import { CommonService } from 'src/app/service/common.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: [
    './forgot-password.component.scss',
    '../../../assets/style/main-layout.scss',
  ],
})
export class ForgotPasswordComponent implements OnInit {
  isPasswordInValid: boolean = false;
  isValidatePasswordInValid: boolean = false;
  formControl = this.fb.group({
    password: ['', Validators.required],
    validatePassword: ['', Validators.required],
  });
  passwordValidator: IPasswordValidator[] = [
    {
      status: false,
      label: '1 uppercase character',
    },
    {
      status: false,
      label: '1 lowercase character',
    },
    {
      status: false,
      label: '1 special character',
    },
    {
      status: false,
      label: '1 number',
    },
    {
      status: false,
      label: 'min 8 chars',
    },
  ];
  returnUrl: string = '';

  constructor(
    private authService: AuthService,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private commonService: CommonService
  ) {}

  ngOnInit(): void {
    const url = this.route.snapshot.queryParamMap.get('returnto');
    this.returnUrl = url || '';

    this.validatePassword();

    this.formControl
      .get('password')
      ?.statusChanges.subscribe((value: FormControlStatus) => {
        console.log(value);
        this.isPasswordInValid = value === 'INVALID';
      });

    this.formControl
      .get('validatePassword')
      ?.statusChanges.subscribe((value: FormControlStatus) => {
        this.isValidatePasswordInValid = value === 'INVALID';
      });
  }

  resetPassword() {
    const emailId = this.route.snapshot.queryParamMap.get('id');
    const password = this.formControl.controls['password'].value;
    if (emailId) {
      this.authService
        .submitForgotPassword(emailId, password)
        .subscribe((resp) => {
          if (resp.responseCodeJson.message === 'link expired') {
            this.commonService.openAlert(
              'Alert',
              'Reset password link expired',
              'purple',
              'info'
            );
          } else {
            this.commonService.openAlert(
              'Success',
              'Successfully reset your password',
              'green',
              'check_circle'
            );
          }
          this.router.navigate(['../']);
        });
    } else {
      this.commonService.openAlert(
        'Email invalid',
        'email id invalid',
        'red',
        'close'
      );
      this.router.navigate(['../']);
    }
  }

  validatePassword() {
    const passwordControl = this.formControl.controls['password'];
    const passwordValidationControl =
      this.formControl.controls['validatePassword'];
    passwordValidationControl.valueChanges.subscribe((value: string) => {
      // uppercase validation
      this.passwordValidator[0].status = /^(?=.*[A-Z]).*$/.test(value);
      // lowercase validation
      this.passwordValidator[1].status = /^(?=.*[a-z]).*$/.test(value);
      // number validation
      this.passwordValidator[3].status = /^(?=.*[0-9]).*$/.test(value);
      // symbol validation
      this.passwordValidator[2].status =
        /^(?=.*[~`!@#$%^&*()--+={}\[\]|\\:;"'<>,.?/_₹]).*$/.test(value);
      // min 8 length validation
      this.passwordValidator[4].status = value.length >= 8;

      this.passwordValidator.forEach((obj: IPasswordValidator) => {
        if (
          !obj.status ||
          passwordControl.value === passwordValidationControl.value
        ) {
          passwordValidationControl.setErrors({ error: true });
        }
      });
    });
  }

  controlStatus(controlName: string): boolean {
    return this.formControl.controls[controlName].valid;
  }
}
