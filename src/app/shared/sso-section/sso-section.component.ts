import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
import { CommonService } from 'src/app/service/common.service';

@Component({
  selector: 'app-sso-section',
  templateUrl: './sso-section.component.html',
  styleUrls: ['./sso-section.component.scss']
})
export class SsoSectionComponent implements OnInit {

  @Input() headerText!: string;
  googleLoader: boolean = false;
  microsoftLoader: boolean = false;
  userLoginData!: any

  constructor(
    private authService : AuthService,
    private commonService : CommonService,
    private router : Router
  ) { }

  ngOnInit(): void {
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
    window.addEventListener('storage', () => {
      const verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '{""}')
      setTimeout(() => {
        if (verifyStatus?.access_token) {
          this.userLoginData = verifyStatus
          console.log(this.userLoginData)
          this.validateUser(verifyStatus?.access_token)
        } else {
          console.log('login failed')
        }
        localStorage.removeItem('ssoStatus')
        console.log(this.userLoginData)
        window.removeEventListener('storage', () => {})
      },3000)
    })
    window.open(url, '_blank', 'location=yes,height=570,width=520,scrollbars=yes,status=yes');
  }

  validateUser(token: string) {
    this.authService.validateUser(token).subscribe((resp) => {
      switch (resp.reqid) {
        case 1:
          this.checkDomain(token);
          break;
        case 2:
          // "Invitation not accepted" :- ask to accept invite or resend the link.
          this.commonService.openAlert(
            'Alert',
            'Please verify your e-mail id to proceed further',
            'purple',
            'info'
          )
          break;
        case 3:
          // "not valid email" :- send link api called.
          this.authService.tempSignUpUser.next({
            token: token
          });
          this.router.navigate(['../sign-up-confirmation']);
          break;
        case 4:
          // success
          // show dashboard (screen not ready yet)
          // redirect to dashboard
          break;
        case 5:
          // "get approval from admin" :- ask ur admin to accept invite.
          this.commonService.openAlert(
            'Alert',
            'Please ask your admin to accept invitation',
            'purple',
            'info'
          )
          break;

        default:
          break;
      }
    });
  }

  checkDomain(token : string) {
    this.authService.checkDomain(token).subscribe((resp) => {
      switch (resp.reqid) {
        case 1:
          // show invite teammate screen
          this.router.navigate(['../team-invite'])
          break;
        case 2:
          // send invitation to email
          this.sendEmailVerification(token)
          break;
        default:
          break;
      }
    });
  }

  sendEmailVerification(token : string) {
    this.authService.sendEmailVerification(token).subscribe((resp) => {
      this.commonService.openAlert(
        'Info',
        'Email verification has been sended, please check your inbox',
        'green',
        'info'
      )
    });
  }


}
