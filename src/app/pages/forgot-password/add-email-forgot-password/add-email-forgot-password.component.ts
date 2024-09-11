import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { NotificationEnum } from 'src/app/model/notification-enum';
import { AuthService } from 'src/app/service/auth.service';
import { FormBuilder, FormControlStatus, Validators } from '@angular/forms';
import { NotificationService } from 'src/app/service/notification.service';
import { DashboardLayoutNotificationService } from 'src/app/service/dashboard-layout-notification.service';

@Component({
  selector: 'app-add-email-forgot-password',
  templateUrl: './add-email-forgot-password.component.html',
  styleUrls: ['./add-email-forgot-password.component.scss']
})
export class AddEmailForgotPasswordComponent implements OnInit {

  isForgetPasswordSubmitted: boolean = false;
  timeLeft : number = 60;
  loader:any = false;

  formControl = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  constructor(
    public dialogRef: MatDialogRef<AddEmailForgotPasswordComponent>,
    private notificationService : DashboardLayoutNotificationService,
    private authService: AuthService,
    private fb: FormBuilder,
  ) { }

  ngOnInit(): void {
  }


  forgotPassword() {

    if(this.isForgetPasswordSubmitted){
      this.notificationService.addNotification(
        'Try after '+this.timeLeft+' seconds',
        'Link has already been sent!',
        NotificationEnum.DANGER
      );
    }

    if (this.controlStatus('email') && !this.isForgetPasswordSubmitted) {
      this.loader = true;
      this.isForgetPasswordSubmitted = true
      const email = this.formControl.controls['email'].value;
      console.log('emila',email)
      this.authService.forgotPassword(email).subscribe((resp) => {
        this.loader = false;
        if (
          resp.responseCodeJson.message === 'no user with that email id found'
        ) {
          this.notificationService.addNotification(
            'email not found',
            'info',
            NotificationEnum.INFO
          );
        } 
        else if(resp.reqid == 2){

          this.notificationService.addNotification(
            resp.responseCodeJson.message,
            'info',
            NotificationEnum.INFO
          );

        }
        else if(resp.reqid == 0){
          this.notificationService.addNotification(
            'Email has been sended to ' + email + ', please check your inbox',
            'info',
            NotificationEnum.INFO
          );
        }

        this.dialogRef.close()
      });

      let interval = setInterval(() => {
        if(this.timeLeft > 0)
          this.timeLeft--;
        else{
          clearInterval(interval)
        }
      },1000)

      setTimeout(() => {
        this.isForgetPasswordSubmitted = false;
      }, 60000)
    }
  }

  controlStatus(controlName: string) {
    return this.formControl.controls[controlName];
  }

}
