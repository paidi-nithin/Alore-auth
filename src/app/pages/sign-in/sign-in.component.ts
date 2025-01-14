import { Component, OnInit, Inject } from '@angular/core';
import { FormBuilder, FormControlStatus, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { DOCUMENT } from '@angular/common';
import { NotificationEnum } from 'src/app/interface/enum/notification-enum';
import { AuthService } from 'src/app/service/auth.service';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';
import { NotificationService } from 'src/app/service/notification.service';
import { AddEmailForgotPasswordComponent } from '../forgot-password/add-email-forgot-password/add-email-forgot-password.component';
import { UpdateProfileComponent } from '../update-profile/update-profile.component';
import { DialogStateService } from 'src/app/service/dialog-state.service';
import { SaveCouponComponent } from '../update-profile/save-coupon/save-coupon.component';
import { PaymentService } from 'src/app/service/payment.service';
import { DashboardLayoutNotificationService } from 'src/app/service/dashboard-layout-notification.service';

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
  timeLeft: number = 60;
  updateProfile: any;

  changeInvalid: boolean = false;
  validToken: any;
  checkNewUser: any;
  AddingnewAccount: any;
  ValidateToken: any

  verifiedEmailCheck: any;

  constructor(
    private authService: AuthService,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private dialog: MatDialog,
    public loginWorkflow: LoginWorkflowService,
    private notificationService: DashboardLayoutNotificationService,
    private dialogStateService: DialogStateService,
    private paymentService: PaymentService,
    @Inject(DOCUMENT) private document: Document
  ) {
    this.getApplicationToken()
  }

  ngOnInit(): void {
    this.updateProfile = JSON.parse(localStorage.getItem('updateProfile') || '[]');
    const url = this.route.snapshot.queryParamMap.get('returnto');
    // checking for deleting the credentilas;
    const delUrl = this.route.snapshot.queryParamMap.get('credsDeletions');
    if (delUrl?.includes('blaze')) {
      if (window && (window as any).fcWidget) {
        console.log("fcwidget is cleared");
        (window as any).fcWidget.user.clear();
      }
      localStorage.clear();
      window.location.href = 'https://' + delUrl + '/login'
    } else if (delUrl?.includes('campaign')) {
      if (window && (window as any).fcWidget) {
        console.log("fcwidget is cleared");
        (window as any).fcWidget.user.clear();
      }
      localStorage.clear();
      window.location.href = 'https://campaign.alore.io/login'
    } else if (delUrl?.includes('camp-test')) {
      localStorage.clear()
      window.location.href = 'https://camp-test.alore.io/login'
    }


    this.route.queryParams.subscribe(params => {
      var newAccount = params['newAccount'];

      if (newAccount) {
        // wait untill the another user has been logging in
        this.AddingnewAccount = true;
      } else {
        this.AddingnewAccount = false;
      }

    })


    const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '[]  ');
    this.returnUrl = url || '';
    if (usrCompObj?.token && !this.AddingnewAccount) {
      // debugger;

      this.loginWorkflow.validateUser(usrCompObj.token, this.returnUrl);
      // (() => {        
      //      this.validateUserByPlan()       
      // })();
      // window.location.reload();

      //   setTimeout(() => {
      //     this.validateUserByPlan() 
      //   console.log('Delayed task executed after 2000 milliseconds');
      // }, 2000);


    }



    const emailControl = this.formControl.controls['email']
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
    this.formControl.valueChanges.subscribe((value: any) => {
      this.errorMessage = ''
    })

    this.loginWorkflow.resendVerification.subscribe((resp: any) => {
      // console.log(resp)
    })

    // this.openUpdateProfile();
  }

  getApplicationToken() {
    this.authService.getApplicationToken('Blaze-alore').subscribe((resp) => {
      this.headerToken = resp.access_token;
    });
  }

  checkingEmailExist() {
    this.loginWorkflow.submitButton.next(true)
    const email = this.formControl.controls['email'].value;
    this.authService.verifyUserEmail(this.headerToken, email).subscribe((resp: any) => {
      if (resp.length >= 1) {
        this.verifiedEmailCheck = resp[0].emailVerified;

        this.signIn()
      } else {
        this.loginWorkflow.submitButton.next(false)
        this.notificationService.addNotification(
          'Oops! Looks like you need to Sign-Up',
          'warning',
          NotificationEnum.DANGER

        );
        this.authService.tempUserMail.next(email);
        this.formControl.controls['email'].setValue("");
        this.formControl.controls['password'].setValue("");
        this.changeInvalid = true;
        // this.router.navigateByUrl('sign-up?returnTo='+this.returnUrl)
      }
    })
  }

  signIn() {
    this.loginWorkflow.submitButton.next(true)
    if (this.verifiedEmailCheck == false) {

      this.loginWorkflow.submitButton.next(false);


    }
    this.authService.signIn(this.formControl.value).subscribe(
      (resp) => {
        if (resp?.access_token) {
          this.ValidateToken = resp.access_token;
          const usrCompObj = {
            token: btoa(resp?.access_token)
          }
          localStorage.setItem('usrCompObj', JSON.stringify(usrCompObj));
          // if returnto parameter exist it will be redirect back, else normal validation will be executed
          this.loginWorkflow.userEmail.next(this.formControl.value.email);
          // this.validateUserByPlan(resp.access_token);
          this.loginWorkflow.validateUser(
            btoa(resp.access_token),
            this.returnUrl,
          );

        } else {
          this.loginWorkflow.submitButton.next(false)
          this.triggerFormError(
            resp?.error_description || ''
          )
        }
      },
      (error) => {
        if (error.status == 401) {
          this.loginWorkflow.submitButton.next(false)
          this.notificationService.addNotification(
            // error?.error?.error_description,
            "Invalid user Credentials",
            'info',
            NotificationEnum.INFO
          );
          this.triggerFormError(
            error?.error?.error_description || ''
          )

        } else {
          this.loginWorkflow.submitButton.next(false)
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

      }
    );
  }



  openUpdateProfile() {
    const dialog = this.dialog.open(UpdateProfileComponent, {
      backdropClass: 'backdrop-background',
      disableClose: false

    });

    // const isDialogOpen = this.dialogStateService.getDialogState();
    // if (isDialogOpen) {
    //   this.dialog.open(UpdateProfileComponent);
    // }

  }

  // forgotPassword() {

  //   if(this.isForgetPasswordSubmitted){
  //     this.notificationService.addNotification(
  //       'Try again after '+this.timeLeft+' seconds',
  //       '',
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
    // console.log(emailValue)
  }

  triggerFormError(message: string) {
    this.formControl.setErrors({ invalid: true });
    this.errorMessage = "Wrong method";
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

  revertBorderCss() {
    this.changeInvalid = false;
  }


  forgotPassword() {
    const dialogRef = this.dialog.open(AddEmailForgotPasswordComponent, {
      backdropClass: 'backdrop-background',
    });
  }


  validateUserByPlan(token: any) {
    if (token) {
      this.authService.validateUserByPlan(btoa(token)).subscribe(
        (resp: any) => {
          // console.log('response in validateUserByPlan: ',resp);
          if (resp.reqid == 6) {
            // this.openCouponPopup();
            this.router.navigateByUrl('billing');
          }
          else {
            return;
          }
        }
      )
    }
  }

  openCouponPopup() {
    const dialog = this.dialog.open(SaveCouponComponent, {
      backdropClass: 'backdrop-background',
      disableClose: true

    });
  }

  resendtheVerifiyEmial() {
    this.authService.sendEmailVerification(btoa(this.ValidateToken)).subscribe((resp => {
      if (resp.code === 200) {
        this.verifiedEmailCheck = true;
        this.notificationService.addNotification(
          'Verification email has been sent successfully!',
          'success',
          NotificationEnum.SUCCESS
        );
      } else {
        this.notificationService.addNotification(
          'Failed to resend verification email. Please try again.',
          'error',
          NotificationEnum.DANGER
        );
      }


    }));
  }


}
