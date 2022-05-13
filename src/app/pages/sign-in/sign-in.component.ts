import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControlStatus, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
import { CommonService } from 'src/app/service/common.service';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';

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
    private commonService: CommonService,
    private loginWorkflow: LoginWorkflowService
  ) {}

  ngOnInit(): void {
    const url = this.route.snapshot.queryParamMap.get('returnto');
    const usrCompObj =  JSON.parse(localStorage.getItem('usrCompObj') || '{}')
    this.returnUrl = url || '';
    
    // if token exist on local storage it will be automaticly validate user
    if (usrCompObj.token) {
      this.loginWorkflow.validateUser(usrCompObj.token)
    }

    // form validation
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
    this.authService.signIn(this.formControl.value).subscribe(
      (resp) => {
        if (resp?.access_token) {
          // if returnto parameter exist it will be redirect back, else normal validation will be executed
          if (this.returnUrl) {
            const url = 'https://blaze.alore.io/chk-credentials/1/1/' + resp?.access_token
            document.location.href = url
          } else {
            const usrCompObj = {
              token : btoa(resp?.access_token)
            }
            localStorage.setItem('usrCompObj', JSON.stringify(usrCompObj));
            this.loginWorkflow.validateUser(resp.access_token, this.formControl.value)
          }
        } else {
          this.triggerFormError(
            resp?.error_description || ''
          )
        }
      },
      (error) => {
        this.triggerFormError(
          error?.error?.error_description || ''
        )
      }
    );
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
