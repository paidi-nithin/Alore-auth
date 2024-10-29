import { Component, Input, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationEnum } from 'src/app/interface/enum/notification-enum';
import { SaveCouponComponent } from 'src/app/pages/update-profile/save-coupon/save-coupon.component';
import { UpdateProfileComponent } from 'src/app/pages/update-profile/update-profile.component';
import { AuthService } from 'src/app/service/auth.service';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';
import { NotificationService } from 'src/app/service/notification.service';

@Component({
  selector: 'app-sso-section',
  templateUrl: './sso-section.component.html',
  styleUrls: ['./sso-section.component.scss']
})
export class SsoSectionComponent implements OnInit {

  @Input() headerText!: string;
  googleLoader: boolean = false;
  microsoftLoader: boolean = false;
  userLoginData!: any;
  returnUrl: string = '';
  isWindowOpened: boolean = false;
  checkNewUser: any;
  reqIdForPayment: any;
  // isPlanSelected:boolean = false
  constructor(
    private authService: AuthService,
    private route: ActivatedRoute,
    private loginWorkflow: LoginWorkflowService,
    private notificationService: NotificationService,
    private dialog: MatDialog,
    private router: Router
  ) { }

  ngOnInit(): void {
    const url = this.route.snapshot.queryParamMap.get('returnto');
    console.log(url)
    this.returnUrl = url || '';
    localStorage.setItem('returnUrl', this.returnUrl);
  }

  getLink(url: string) {
    if (url === 'social/googleURL') {
      this.googleLoader = true
    } else {
      this.microsoftLoader = true
    }
    this.authService.getSignInLink(url).subscribe((resp: any) => {
      this.googleLoader = false
      this.microsoftLoader = false
      if (resp.responseCodeJson.code === 200) {
        this.goToLink(resp.object)
      }
    })
  }

  // goToLink(url: string) {
  //   // start to watch localstorage changes
  //   window.addEventListener('storage', () => {
  //     const verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '')
  //     setTimeout(() => {
  //       // if accesstoken exist, login will be verified
  //       if (verifyStatus?.access_token) {
  //         this.userLoginData = verifyStatus
          
  //         this.loginWorkflow.validateUser(
  //           btoa(verifyStatus?.access_token),
  //           this.returnUrl
  //         )
  //         // if (this.returnUrl == 'campaign.alore.io' || this.returnUrl == 'blaze.alore.io') {
           
  //         //   // this.validateUserByPlanForOtherHost(verifyStatus.access_token);
  //         // } else {
  //         //   // this.validateUserByPlan();
  //         // }

        
  //       } else {
  //         const errorMessage: string = verifyStatus?.responseCodeJson?.message ||
  //           'We are facing issue to load your data, please try again or contact support'
  //         this.notificationService.addNotification(
  //           errorMessage,
  //           'warning',
  //           NotificationEnum.WARNING
  //         );
  //       }
  //       // removing watch in local storage
  //       // localStorage.removeItem('ssoStatus')
  //       window.removeEventListener('storage', () => { })
  //     }, 3000)
  //   })
  //   window.open(url, '_blank', 'location=yes,height=570,width=520,scrollbars=yes,status=yes');
  // }

  

  //for update pop up
  
  
  goToLink(url: string) {
    const storageEventListener = () => {
      const verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '');
      setTimeout(() => {
        // if accesstoken exists, login will be verified
        if (verifyStatus?.access_token) {
          this.userLoginData = verifyStatus;
  
          // Validate user login
          this.loginWorkflow.validateUser(
            btoa(verifyStatus?.access_token),
            this.returnUrl
          );
  
          // Remove the event listener after validation
          window.removeEventListener('storage', storageEventListener);
  
        } else {
          const errorMessage: string = verifyStatus?.responseCodeJson?.message ||
            'We are facing an issue loading your data, please try again or contact support';
          this.notificationService.addNotification(
            errorMessage,
            'warning',
            NotificationEnum.WARNING
          );
        }
      }, 3000);
    };
  
    // Start watching localStorage changes
    window.addEventListener('storage', storageEventListener);
  
    // Open the new window
    window.open(url, '_blank', 'location=yes,height=570,width=520,scrollbars=yes,status=yes');
  }
  
  
  
  openUpdateProfile() {
    const dialog = this.dialog.open(UpdateProfileComponent, {
      backdropClass: 'backdrop-background',
      disableClose: true

    });

  }


  validateUserByPlan() {
    const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '[]  ');
    if (usrCompObj?.token) {
      this.authService.validateUserByPlan(usrCompObj?.token).subscribe(
        (resp: any) => {
          
          if (resp.reqid == 6) {
            // this.openCouponPopup();
            this.router.navigateByUrl('billing');
          }
          else {
            return
          }
        }
      )
    }
  }

  // validateUserByPlanForOtherHost(token: any) {
  //   if (token) {
  //     this.authService.validateUserByPlan(btoa(token)).subscribe(
  //       (resp: any) => {
  //         if (resp.reqid == 6) {
           
  //           this.reqIdForPayment = resp.reqid;
           
  //           this.router.navigateByUrl('billing');
  //         }
  //         else {
  //           return;
  //         }
  //       }
  //     )
  //   }
  // }

  openCouponPopup() {
    const dialog = this.dialog.open(SaveCouponComponent, {
      backdropClass: 'backdrop-background',
      disableClose: true

    });
  }

}
