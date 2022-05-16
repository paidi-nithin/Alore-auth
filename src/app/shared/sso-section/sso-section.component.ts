import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
import { CommonService } from 'src/app/service/common.service';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';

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
  returnUrl: string = ''

  constructor(
    private authService : AuthService,
    private commonService : CommonService,
    private router : Router,
    private route: ActivatedRoute,
    private loginWorkflow : LoginWorkflowService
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
    window.addEventListener('storage', () => {
      const verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '{""}')
      setTimeout(() => {
        // if accesstoken exist, login will be verified
        if (verifyStatus?.access_token) {
          this.userLoginData = verifyStatus
          // if returnto parameter exist it will be redirect back, else normal validation will be executed
          if(this.returnUrl){
            const url = 'https://blaze.alore.io/chk-credentials/1/1/' + verifyStatus?.access_token
            document.location.href = url
          } else {
            this.loginWorkflow.validateUser(btoa(verifyStatus?.access_token))
          }
        } else {
          console.log('login failed')
        }
        // removing watch in local storage
        localStorage.removeItem('ssoStatus')
        window.removeEventListener('storage', () => {})
      },3000)
    })
    window.open(url, '_blank', 'location=yes,height=570,width=520,scrollbars=yes,status=yes');
  }

}
