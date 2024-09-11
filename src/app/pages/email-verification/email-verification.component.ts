import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationEnum } from 'src/app/interface/enum/notification-enum';
import { AuthService } from 'src/app/service/auth.service';
import { DashboardLayoutNotificationService } from 'src/app/service/dashboard-layout-notification.service';
import { NotificationService } from 'src/app/service/notification.service';

@Component({
  selector: 'app-email-verification',
  templateUrl: './email-verification.component.html',
  styleUrls: ['./email-verification.component.scss']
})
export class EmailVerificationComponent implements OnInit {

  returnUrl:any = ''
  constructor(
    private authService : AuthService,
    private route : ActivatedRoute,
    private router : Router,
    private notificationService : DashboardLayoutNotificationService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.queryParamMap.get('VerificationId');
    this.returnUrl = localStorage.getItem('returnUrl')
    if (id) {
     
      this.verifyEmail(id)
    } else {
      // alert('invalid verifiacation id')
      if(this.returnUrl && this.returnUrl !== ''){
      this.router.navigateByUrl(`/?returnto=${this.returnUrl}`)
      } else{
        this.router.navigate([''])

      }
      

    }
  }

  verifyEmail(id : any){
    this.authService.verifyEmail(id).subscribe((resp) => {
      if(resp.responseCodeJson.code == 200){
        this.notificationService.addNotification(
          'Email successfully verified',
          'success',
          NotificationEnum.SUCCESS
        );

        
      } else{
        this.notificationService.addNotification(
          resp.responseCodeJson.message,
          'info',
          NotificationEnum.INFO
        );
      }
      
      if(this.returnUrl && this.returnUrl != ''){
      this.router.navigateByUrl(`/?returnto=${this.returnUrl}`)
      } else{
      this.router.navigate([''])

      }
      
    })
  }

}
