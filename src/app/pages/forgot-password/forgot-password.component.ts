import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControlStatus, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IPasswordValidator } from 'src/app/interface/password-validator';
import { AuthService } from 'src/app/service/auth.service';
import { NotificationService } from 'src/app/service/notification.service';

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
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    const url = this.route.snapshot.queryParamMap.get('returnto');
    this.returnUrl = url || '';

    this.validatePassword();

    // this.formControl
    //   .get('password')
    //   ?.statusChanges.subscribe((value: FormControlStatus) => {
    //     this.isPasswordInValid = value === 'INVALID';
    //   });

    // this.formControl
    //   .get('validatePassword')
    //   ?.statusChanges.subscribe((value: FormControlStatus) => {
    //     this.isValidatePasswordInValid = value === 'INVALID';
    //   });
  }

  resetPassword() {
    const emailId = this.route.snapshot.queryParamMap.get('id');
    const password = this.formControl.controls['password'].value;
    if (emailId) {
      this.authService.submitForgotPassword(emailId, password).subscribe((resp) => {
        if (resp.responseCodeJson.message === 'link expired') {
          this.notificationService.addNotification(
            'Reset password link expired',
            'info',
            'info-rocket'
          )
          this.router.navigate(['../'])
        } else {
          this.router.navigateByUrl('forgetPassword/success')
        }
      })
    } else {
      this.notificationService.addNotification(
        'email id invalid',
        'info',
        'info-rocket'
      )
      this.router.navigate(['../']);
    }
  }

  validatePassword() {
    const passwordControl = this.formControl.controls['password'];
    const validatePasswordControl = this.formControl.controls['validatePassword'];

    // validate main password
    passwordControl.valueChanges.subscribe((value: string) => {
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
        console.log(obj)
        if (
          !obj.status
        ) {
          passwordControl.setErrors({ error: true });
        }
      });
    });

    // validate password confirmation
    validatePasswordControl.valueChanges.subscribe((value) => {
      console.log(value)
      console.log(passwordControl.value)
      if (value != passwordControl.value) {
        validatePasswordControl.setErrors({ error: true });
      }
    })
  }

  controlStatus(controlName: string) {
    return this.formControl.controls[controlName];
  }
}
