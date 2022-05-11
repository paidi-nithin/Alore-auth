import { Component, Input, OnInit } from '@angular/core';
import { AuthService } from 'src/app/service/auth.service';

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
    private authService : AuthService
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
          this.login()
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

  login(){

  }

}
