import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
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

  constructor(
    private authService : AuthService,
    private route: ActivatedRoute,
    private loginWorkflow : LoginWorkflowService,
    private notificationService : NotificationService
  ) { }

  ngOnInit(): void {
    const url = this.route.snapshot.queryParamMap.get('returnto');
    this.returnUrl = url || ''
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
    this.isWindowOpened = true
    window.addEventListener('storage', () => {
      this.isWindowOpened = false
      const verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '{""}')
      setTimeout(() => {
        // if accesstoken exist, login will be verified
        if (verifyStatus?.access_token) {
          this.userLoginData = verifyStatus
          // if returnto parameter exist it will be redirect back, else normal validation will be executed
          this.loginWorkflow.validateUser(
            btoa(verifyStatus?.access_token),
            this.returnUrl
          )
        } else {
          const errorMessage : string = verifyStatus?.responseCodeJson?.message ||
                                        'We are facing issue to load your data, please try again or contact support'
          this.notificationService.addNotification(
            errorMessage,
            'warning',
            'warning-sad'
          )
          console.log('login failed', verifyStatus)
        }
        // removing watch in local storage
        localStorage.removeItem('ssoStatus')
        window.removeEventListener('storage', () => {})
      },3000)
    })
    window.open(url, '_blank', 'location=yes,height=570,width=520,scrollbars=yes,status=yes');
  }

}
