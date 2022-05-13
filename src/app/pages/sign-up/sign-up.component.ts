import {
  AfterViewInit,
  Component,
  ElementRef,
  OnInit,
  ViewChild,
} from '@angular/core';
import { FormBuilder, FormControlStatus, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
import { IPasswordValidator } from '../../interface/password-validator';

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
  isEmailInValid: boolean = false;
  isPasswordInValid: boolean = false;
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
      label: 'min 8 chars',
    },
  ];
  signupDone: boolean = false;
  headerToken: string = '';
  returnUrl: string = '';

  formControl = this.fb.group({
    email: [null, [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private activateRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const url = this.activateRoute.snapshot.queryParamMap.get('returnto');
    this.returnUrl = url || '';

    this.validatePassword();
    this.getApplicationToken();

    this.formControl.valueChanges.subscribe((value) => {
      this.errorMessage = '';
    });

    this.formControl
      .get('email')
      ?.statusChanges.subscribe((value: FormControlStatus) => {
        this.isEmailInValid = value === 'INVALID';
      });

    this.formControl
      .get('password')
      ?.statusChanges.subscribe((value: FormControlStatus) => {
        this.isPasswordInValid = value === 'INVALID';
      });
  }

  signUp() {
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
        this.formControl.controls['email'].setErrors({
          invalid: true,
        });
        this.errorMessage = error.error.errorMessage + 'or try to sign in';
      }
    );
  }

  signIn() {
    const formValue = this.formControl.value;
    this.authService.signIn(formValue).subscribe((resp) => {
      if (resp?.access_token) {
        this.validateUser(resp.access_token);
      }
    });
  }

  validateUser(token: string) {
    this.authService.validateUser(token).subscribe((resp) => {
      switch (resp.reqid) {
        case 1:
          this.checkDomain(token);
          break;
        case 2:
          // "Invitation not accepted" :- ask to accept invite or resend the link.
          this.triggerFormError(
            'Pease check your inbox & accept email invitation'
          );

          break;
        case 3:
          // "not valid email" :- send link api called.
          this.authService.tempSignUpUser.next({
            token: token,
            ...this.formControl.value,
          });
          this.router.navigate(['../sign-up-confirmation']);
          break;
        case 4:
          // success
          // show dashboard (screen not ready yet)
          break;
        case 5:
          // "get approval from admin" :- ask ur admin to accept invite.
          this.triggerFormError('Please ask your admin to accept invitation');
          break;

        default:
          this.triggerFormError(resp.responseCodeJson.message);
          break;
      }
    });
  }

  checkDomain(token: string) {
    this.authService.checkDomain(token).subscribe((resp) => {
      switch (resp.reqid) {
        case 1:
          // show invite teammate screen (screen not ready yet)
          break;
        case 2:
          this.authService.onboardingScreen.next(true);
          this.authService.tempSignUpUser.next({
            token: token,
            ...this.formControl.value,
          });
          this.router.navigate(['../sign-up-confirmation']);
          break;
        default:
          this.triggerFormError(resp.responseCodeJson.message);
          break;
      }
    });
  }

  getApplicationToken() {
    this.authService.getApplicationToken('Blaze-alore').subscribe((resp) => {
      this.headerToken = resp.access_token;
    });
  }

  triggerFormError(message: string) {
    this.formControl.setErrors({ invalid: true });
    this.errorMessage = message;
  }

  validatePassword(): void {
    const emailcontrol = this.formControl.controls['password'];
    emailcontrol.valueChanges.subscribe((value: string) => {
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

      console.log(value.length, value);
      this.passwordValidator.forEach((obj: IPasswordValidator) => {
        if (!obj.status) {
          emailcontrol.setErrors({ error: true });
        }
      });
    });
  }

  controlStatus(controlName: string): boolean {
    return this.formControl.controls[controlName].valid;
  }
}
