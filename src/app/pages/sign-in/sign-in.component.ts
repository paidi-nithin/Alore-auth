import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControlStatus, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationEnum } from 'src/app/interface/enum/notification-enum';
import { AuthService } from 'src/app/service/auth.service';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';
import { NotificationService } from 'src/app/service/notification.service';
import { AddEmailForgotPasswordComponent } from '../forgot-password/add-email-forgot-password/add-email-forgot-password.component';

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
  isPersonalEmail: boolean = false;
  isEmailFormatInvalid: boolean = false;
  headerToken: string = '';
  timeLeft : number = 60;

  changeInvalid: boolean = false

  constructor(
    private authService: AuthService,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private dialog: MatDialog,
    public loginWorkflow: LoginWorkflowService,
    private notificationService : NotificationService
  ) {
    this.getApplicationToken()
  }

  ngOnInit(): void {
    const url = this.route.snapshot.queryParamMap.get('returnto');
    const usrCompObj =  JSON.parse(localStorage.getItem('usrCompObj') || '[]  ')
    this.returnUrl = url || '';
    if (usrCompObj?.token) {
      this.loginWorkflow.validateUser(usrCompObj.token, this.returnUrl)
    }

    const emailControl = this.formControl.controls['email']
    emailControl.valueChanges.subscribe((value : string) => {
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
          invalid : true
        })
      } else {
        this.isEmailFormatInvalid = false
        this.isPersonalEmail = false
      }
    })
    this.formControl.valueChanges.subscribe((value : any) => {
      this.errorMessage = ''
    })
  }

  getApplicationToken() {
    this.authService.getApplicationToken('Blaze-alore').subscribe((resp) => {
      this.headerToken = resp.access_token;
    });
  }

  checkingEmailExist() {
    const email = this.formControl.controls['email'].value
    this.authService.verifyUserEmail(this.headerToken, email).subscribe((resp : any) => {
      console.log(resp)
      if (resp.length >= 1) {
        this.signIn()
      } else {
        this.notificationService.addNotification(
          'Oops! Looks like you need to Sign-Up',
          'warning',
          NotificationEnum.DANGER

        );
        this.authService.tempUserMail.next(email)
        this.formControl.controls['email'].setValue("");
        this.formControl.controls['password'].setValue("");
        this.changeInvalid = true;
        // this.router.navigateByUrl('sign-up?returnTo='+this.returnUrl)
      }
    })
  }

  signIn() {
    this.loginWorkflow.submitButton.next(true)
    this.authService.signIn(this.formControl.value).subscribe(
      (resp) => {
        console.log(resp)
        if (resp?.access_token) {
          // if returnto parameter exist it will be redirect back, else normal validation will be executed
          this.loginWorkflow.userEmail.next(this.formControl.value.email)
          this.loginWorkflow.validateUser(
            btoa(resp.access_token),
            this.returnUrl
          )
        } else {
          this.loginWorkflow.submitButton.next(false)
          this.triggerFormError(
            resp?.error_description || ''
          )
        }
      },
      (error) => {
        this.loginWorkflow.submitButton.next(false)
        
        console.log(error)
        this.notificationService.addNotification(
          // error?.error?.error_description,
          "Using wrong method, try gmail or outlook",
          'info',
          NotificationEnum.INFO
        );
        this.triggerFormError(
          error?.error?.error_description || ''
        )
      }
    );
  }

  // forgotPassword() {

  //   if(this.isForgetPasswordSubmitted){
  //     this.notificationService.addNotification(
  //       'Try after '+this.timeLeft+' seconds',
  //       'Link has already been sent!',
  //       NotificationEnum.DANGER
  //     );
  //   }

  //   if (this.controlStatus('email') && !this.isForgetPasswordSubmitted) {
  //     this.isForgetPasswordSubmitted = true
  //     const email = this.formControl.controls['email'].value;
  //     this.authService.forgotPassword(email).subscribe((resp) => {
  //       if (
  //         resp.responseCodeJson.message === 'no user with that email id found'
  //       ) {
  //         this.notificationService.addNotification(
  //           'email not found',
  //           'info',
  //           NotificationEnum.INFO
  //         );
  //       } 
  //       else if(resp.reqid == 2){

  //         this.notificationService.addNotification(
  //           resp.responseCodeJson.message,
  //           'info',
  //           NotificationEnum.INFO
  //         );

  //       }
  //       else if(resp.reqid == 0){
  //         this.notificationService.addNotification(
  //           'Email has been sended to ' + email + ', please check your inbox',
  //           'info',
  //           NotificationEnum.INFO
  //         );
  //       }
  //     });

  //     let interval = setInterval(() => {
  //       if(this.timeLeft > 0)
  //         this.timeLeft--;
  //       else{
  //         clearInterval(interval)
  //       }
  //     },1000)

  //     setTimeout(() => {
  //       this.isForgetPasswordSubmitted = false;
  //     }, 60000)
  //   }
  // }

  // sendEmailVerification() {
  //   const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}')
  //   this.loginWorkflow.resendEmail.next(false)
  //   this.authService.sendEmailVerification(usrCompObj.token).subscribe((resp) => {
  //     if (resp.responseCodeJson.code === 200) {
  //       this.notificationService.addNotification(
  //         'email verification has been sended',
  //         'info',
  //         NotificationEnum.INFO
  //       );
  //     }
  //   });
  // }

  resendApproval() {
    const emailValue = this.formControl.controls['email'].value?.split('@')[1]
    console.log(emailValue)
  }

  triggerFormError(message: string) {
    this.formControl.setErrors({ invalid: true });
    this.errorMessage = "Wrong method";
  }

  controlStatus(controlName: string) {
    return this.formControl.controls[controlName];
  }

  checkPersonalEmail(email : string) : boolean {
    const emailValidation: number[] = []
    this.loginWorkflow.invalidMailList.forEach((value : string) => {
      if(email.includes(value)) {
        emailValidation.push(1)
      } else {
        emailValidation.push(0)
      }
    })
    return emailValidation.includes(1)
  }

  revertBorderCss() {
    this.changeInvalid = false;
  }


  forgotPassword() {
    const dialogRef = this.dialog.open(AddEmailForgotPasswordComponent, {
      backdropClass: 'backdrop-background',
    });
  }
  
}
