import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';

@Component({
  selector: 'app-sso-microsoft',
  templateUrl: './sso-microsoft.component.html',
  styleUrls: ['./sso-microsoft.component.scss']
})
export class SsoMicrosoftComponent implements OnInit {

  message : string = 'processing...'

  constructor(
    private route : ActivatedRoute,
    private authService : AuthService
  ) { }

  ngOnInit(): void {
    const param = this.route.snapshot.queryParamMap.get('code')
    if (param) {
      this.verifyCode(param)
    }
  }

  verifyCode(code : string) {
    this.authService.outlookVerifyCode(code).subscribe(
      (resp) => {
        if(resp?.object?.access_token){
          this.message = 'login successfully'
          localStorage.setItem('ssoStatus', JSON.stringify(resp.object))
        } else {
          this.message = resp.responseCodeJson.message
          localStorage.setItem('ssoStatus', JSON.stringify(resp))
        }
        setTimeout(() => {
          window.opener = self;
          window.close();
        }, 500)
      },
      (error) => {
        this.message = 'error someting wrong, please retry'
        setTimeout(() => {
          window.opener = self;
          window.close();
        }, 500)
      }
    )
  }
}
