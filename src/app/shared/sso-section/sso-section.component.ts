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
  reqIdForPayment:any;
  // isPlanSelected:boolean = false
  constructor(
    private authService : AuthService,
    private route: ActivatedRoute,
    private loginWorkflow : LoginWorkflowService,
    private notificationService : NotificationService,
    private dialog: MatDialog,
    private router: Router
  ) { }

  ngOnInit(): void {
    const url = this.route.snapshot.queryParamMap.get('returnto');
    console.log(url)
    this.returnUrl = url || '';
    localStorage.setItem('returnUrl',this.returnUrl);
  }

  getLink(url : string){
    if (url === 'social/googleURL') {
      this.googleLoader = true
    } else {
      this.microsoftLoader = true
    }
    this.authService.getSignInLink(url).subscribe((resp : any) => {
      this.googleLoader = false
      this.microsoftLoader = false
      if (resp.responseCodeJson.code === 200) {
        this.goToLink(resp.object)
      }
    })
  }

  goToLink(url: string){
    // start to watch localstorage changes
    console.log('url inside gotoLink: ',url);
    window.addEventListener('storage', () => {
      const verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '')
      console.log('verifyStatus inside gotoLink: ',verifyStatus);
      setTimeout(() => {
        // if accesstoken exist, login will be verified
        if (verifyStatus?.access_token) {
          this.userLoginData = verifyStatus
          // console.log('verifyStatus in sso: ',verifyStatus);
          // console.log('verifyStatus?.access_token in sso:  ',verifyStatus?.access_token);
          
          // if returnto parameter exist it will be redirect back, else normal validation will be executed
          // if(this.loginWorkflow.isPlanSected == true)
          this.loginWorkflow.validateUser(
            btoa(verifyStatus?.access_token),
            this.returnUrl
          )
          // localStorage.setItem('responseAccessToken',verifyStatus?.access_token);
          if(this.returnUrl == 'campaign.alore.io' || this.returnUrl == 'blaze.alore.io') {
            // const token =  JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
            // this.loginWorkflow.gotoUrl(token,this.returnUrl)
            // console.log("this.returnUrl:  ",this.returnUrl);
            this.validateUserByPlanForOtherHost(verifyStatus.access_token);
          } else{
            this.validateUserByPlan();
          }
          
          // this.validateUserByPlan();
          // this.openUpdateProfile();
          // this.checkForNewUser();
        } else {
          const errorMessage : string = verifyStatus?.responseCodeJson?.message ||
                                        'We are facing issue to load your data, please try again or contact support'
          this.notificationService.addNotification(
            errorMessage,
            'warning',
            NotificationEnum.WARNING
          );
        }
        // removing watch in local storage
        // localStorage.removeItem('ssoStatus')
        window.removeEventListener('storage', () => {})
      },3000)
    })
    window.open(url, '_blank', 'location=yes,height=570,width=520,scrollbars=yes,status=yes');
  }

    //for update pop up
    openUpdateProfile() {
      const dialog = this.dialog.open(UpdateProfileComponent, {
        backdropClass: 'backdrop-background',
        disableClose: true
  
      });
    
    }

    checkForNewUser(){
      let accessToken = localStorage.getItem('accessTokenSso') || '';
      this.authService.userDetailCheck(accessToken).subscribe((resp: any) => {
        // console.log('response in sign in from sso: ',resp);
        // debugger;
        this.checkNewUser = resp.object;
        
  
         
        if (!this.checkNewUser && resp.responseCodeJson.code == 200) 
        {             
            this.openUpdateProfile();            
          
        } 
       
      });
    }
  
    //update pop up end

    validateUserByPlan(){
      const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '[]  ');
      if (usrCompObj?.token) {
        this.authService.validateUserByPlan(usrCompObj?.token).subscribe(
          (resp:any)=>{
            // console.log('response in validateUserByPlan: ',resp);
            if(resp.reqid == 6){
              // this.openCouponPopup();
              this.router.navigateByUrl('billing');
            }            
            else{
              return
            }
          }
        )
      }
    }

    validateUserByPlanForOtherHost(token:any){
      console.log("token:   ", token)
      if (token) {
        this.authService.validateUserByPlan(btoa(token)).subscribe(
          (resp:any)=>{            
            // console.log('response in validateUserByPlanForOtherHost: ',resp);                        
            if(resp.reqid == 6){ 
              // console.log('resp.reqId in validateUserByPlanForOtherHost: ',resp.reqid);
              this.reqIdForPayment = resp.reqid;
              // console.log('this.reqIdForPayment: ',this.reqIdForPayment);            
              // this.openCouponPopup();
              this.router.navigateByUrl('billing');
            }            
            else{
              return;
            }
          }
        )
      }
    }
  
    openCouponPopup(){
      const dialog = this.dialog.open(SaveCouponComponent, {
        backdropClass: 'backdrop-background',
        disableClose: true
  
      });
    }

}
