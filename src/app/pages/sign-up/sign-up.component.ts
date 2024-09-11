import {
  AfterViewInit,
  Component,
  ElementRef,
  OnInit,
  ViewChild,
} from '@angular/core';
import { FormBuilder, FormControlStatus, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationEnum } from 'src/app/interface/enum/notification-enum';
import { AuthService } from 'src/app/service/auth.service';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';
import { NotificationService } from 'src/app/service/notification.service';
import { IPasswordValidator } from '../../interface/password-validator';
import { DashboardLayoutNotificationService } from 'src/app/service/dashboard-layout-notification.service';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: [
    './sign-up.component.scss',
    '../../../assets/style/main-layout.scss',
  ],
})
export class SignUpComponent implements OnInit {

  errorMessage: string = '';
  passwordValidator: IPasswordValidator[] = [
    {
      status: false,
      label: '1 uppercase chars',
    },
    {
      status: false,
      label: '1 lowercase chars',
    },
    {
      status: false,
      label: '1 special chars',
    },
    {
      status: false,
      label: '1 number',
    },
    {
      status: false,
      label: 'min 12 chars',
    },
  ];
  headerToken: string = '';
  returnUrl: string = '';
  isPersonalEmail: boolean = false;
  isEmailFormatInvalid: boolean = false;
  tempToken: any;
  validateToken: any;

  formControl = this.fb.group({
    email: [null, [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private activateRoute: ActivatedRoute,
    public loginWorkflow: LoginWorkflowService,
    private notificationService: DashboardLayoutNotificationService
  ) {
    this.getApplicationToken();
  }

  ngOnInit(): void {
    this.tempToken = JSON.parse(localStorage.getItem('usrCompObj') || '{}').token
    const url = this.activateRoute.snapshot.queryParamMap.get('returnto');
    this.returnUrl = url || '';
    this.validatePassword();

    this.formControl.valueChanges.subscribe((value) => {
      this.errorMessage = '';
    });

    const emailControl = this.formControl.controls['email']
    if (this.authService.tempUserMail.value) {
      emailControl.setValue(this.authService.tempUserMail.value)
    }
    emailControl.valueChanges.subscribe((value: string) => {
      const splittedValue = value.split('.')
      const splittedValue2 = value.split('@')
      if (
        !value.includes('@') ||
        splittedValue[0]?.length < 1 ||
        splittedValue[1]?.length < 1 ||
        splittedValue.length <= 1 ||
        splittedValue[1].includes(',') ||
        splittedValue[0].includes(',') ||
        this.checkPersonalEmail(value)
      ) {
        this.isPersonalEmail = this.checkPersonalEmail(value)
        this.isEmailFormatInvalid = true

        emailControl.setErrors({
          invalid: true
        })
      } else {
        this.isEmailFormatInvalid = false
        this.isPersonalEmail = false
      }
    })
  }

  signUp() {
    this.loginWorkflow.submitButton.next(true)
    const formValue = this.formControl.value;
    const payload = {
      email: formValue.email,
      enabled: 'true',
      username: formValue.email,
      credentials: [
        {
          type: 'password',
          value: formValue.password,
          temporary: false,
        },
      ],
    };
    this.authService.signUp(payload, this.headerToken).subscribe(
      (resp) => {

        this.signIn();

      },
      (error) => {
        // console.log(error)
        this.loginWorkflow.submitButton.next(false)
        this.formControl.controls['email'].setErrors({
          invalid: true,
        });
        if (error.error.errorMessage === 'User exists with same username') {
          // if user already exist it will be redirect to dashbaord
          this.notificationService.addNotification(
            error.error.errorMessage + ' or try to sign in',
            'info',
            NotificationEnum.INFO
          );

          if (this.returnUrl != '' && this.returnUrl) {
            this.router.navigateByUrl(`/?returnto=${this.returnUrl}`);
          } else {
            this.router.navigate(['']);
          }
        } else {
          this.errorMessage = error.error.errorMessage
          // console.log(this.errorMessage)
        }
      }
    );
  }

  signIn() {
    const formValue = this.formControl.value;
    this.authService.signIn(formValue).subscribe(
      (resp) => {
        this.validateToken = resp.access_token;
        this.emailCheck(btoa(this.validateToken));   // verification email

        if (resp?.access_token) {
          this.loginWorkflow.validateUser(

            btoa(resp.access_token),
            this.returnUrl,
            'signup',
            this.formControl.value
          )
        }
        else {
          this.loginWorkflow.submitButton.next(false);
          this.triggerFormError(
            resp?.error_description || ''
          )
        }
      },
      (error) => {
        // console.log(error)
        this.loginWorkflow.submitButton.next(false);
        this.triggerFormError(
          error?.error?.error_description || ''
        )
      }
    );

    this.router.navigateByUrl("sign-up-confirmation");
  }

  getApplicationToken() {
    this.authService.getApplicationToken('Blaze-alore').subscribe((resp) => {
      this.headerToken = resp.access_token;
    });
    const tempToken = this.authService.tempSignUpUser.value;
  }

  triggerFormError(message: string) {
    this.formControl.setErrors({ invalid: true });
    this.errorMessage = message;
  }

  validatePassword(): void {
    const passwordControl = this.formControl.controls['password'];

    // validate main password
    passwordControl.valueChanges!.subscribe((value: string) => {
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
      this.passwordValidator[4].status = value.length >= 12;

      this.passwordValidator.forEach((obj: IPasswordValidator) => {
        if (
          !obj.status
        ) {
          passwordControl.setErrors({ error: true });
        }
      });
    });
  }

  controlStatus(controlName: string) {
    return this.formControl.controls[controlName];
  }

  checkPersonalEmail(email: string): boolean {
    const emailValidation: number[] = []
    this.loginWorkflow.invalidMailList.forEach((value: string) => {
      if (email.includes(value)) {
        emailValidation.push(1)
      } else {
        emailValidation.push(0)
      }
    })
    return emailValidation.includes(1)
  }

  emailCheck(token: any) {
    // const email = this.formControl.controls['email'].value;
    // console.log(email)
    this.authService.sendEmailVerification(token).subscribe((resp => {
      // if (resp.responseCodeJson.code === 200) {

      // }


    }));
  }

}
