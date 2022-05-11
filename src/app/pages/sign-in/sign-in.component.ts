import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControlStatus, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
import { CommonService } from 'src/app/service/common.service';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: [
    './sign-in.component.scss',
    '../../../assets/style/main-layout.scss',
  ],
})
export class SignInComponent implements OnInit {
  userToken: string = '';
  errorMessage: string = '';
  formControl = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });
  isEmailInValid: boolean = false;
  isPasswordInValid: boolean = false;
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

  signIn() {
    this.authService.signIn(this.formControl.value).subscribe((resp) => {
      if (resp?.access_token) {
        this.validateUser(resp.access_token);
      }
    });
  }

  forgotPassword() {
    if (this.controlStatus('email')) {
      const email = this.formControl.controls['email'].value;
      this.authService.forgotPassword(email).subscribe((resp) => {
        if (
          resp.responseCodeJson.message === 'no user with that email id found'
        ) {
          this.commonService.openAlert(
            'Email not found',
            'No user with that email found',
            'red',
            'close'
          );
        } else {
          this.commonService.openAlert(
            'Success',
            'Email has been sended to ' + email + ', please check your inbox',
            'green',
            'check_circle'
          );
        }
      });
    }
  }

  validateUser(token: string) {
    this.authService.validateUser(token).subscribe((resp) => {
      switch (resp.reqid) {
        case 1:
          this.checkDomain(token);
          break;
        case 2:
          // "Invitation not accepted" :- ask to accept invite or resend the link.
          this.userToken = token;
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

  sendEmailVerification() {
    this.authService.sendEmailVerification(this.userToken).subscribe((resp) => {
      this.errorMessage =
        'Email verification has been sended, please check your inbox';
    });
  }

  triggerFormError(message: string) {
    this.formControl.setErrors({ invalid: true });
    this.errorMessage = message;
  }

  controlStatus(controlName: string) {
    return this.formControl.controls[controlName].valid;
  }
}
