import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControlStatus, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';
import { NotificationService } from 'src/app/service/notification.service';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: [
    './sign-in.component.scss',
    '../../../assets/style/main-layout.scss',
  ],
})
export class SignInComponent implements OnInit {
  errorMessage: string = '';
  formControl = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });
  returnUrl: string = '';
  isForgetPasswordSubmitted: boolean = false;

  constructor(
    private authService: AuthService,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    public loginWorkflow: LoginWorkflowService,
    private notificationService : NotificationService
  ) {}

  ngOnInit(): void {
    const url = this.route.snapshot.queryParamMap.get('returnto');
    const usrCompObj =  JSON.parse(localStorage.getItem('usrCompObj') || '{}')
    this.returnUrl = url || '';
    
    // if token exist on local storage it will be automaticly validate user
    if (usrCompObj.token) {
      this.loginWorkflow.validateUser(usrCompObj.token)
    }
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
            this.loginWorkflow.validateUser(btoa(resp.access_token), this.formControl.value)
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
    if (this.controlStatus('email') && !this.isForgetPasswordSubmitted) {
      this.isForgetPasswordSubmitted = true
      const email = this.formControl.controls['email'].value;
      this.authService.forgotPassword(email).subscribe((resp) => {
        if (
          resp.responseCodeJson.message === 'no user with that email id found'
        ) {
          this.notificationService.addNotification(
            'email not found',
            'info',
            'info-rocket'
          )
        } else {
          this.notificationService.addNotification(
            'Email has been sended to ' + email + ', please check your inbox',
            'info',
            'info-rocket'
          );
        }
      });
    }
  }

  sendEmailVerification() {
    const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}')
    this.loginWorkflow.resendEmail.next(false)
    this.authService.sendEmailVerification(usrCompObj.token).subscribe((resp) => {
      this.errorMessage =
        'Email verification has been sended, please check your inbox';
    });
  }

  triggerFormError(message: string) {
    this.formControl.setErrors({ invalid: true });
    this.errorMessage = message;
  }

  controlStatus(controlName: string) {
    return this.formControl.controls[controlName];
  }
}
