import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';

@Component({
  selector: 'app-sso-google',
  templateUrl: './sso-google.component.html',
  styleUrls: ['./sso-google.component.scss']
})
export class SsoGoogleComponent implements OnInit {

  message : string = 'processing...'

  constructor(
    private route : ActivatedRoute,
    private authService : AuthService,
  ) { }

  ngOnInit(): void {
    const param = this.route.snapshot.queryParamMap.get('code');
    
    if (param) {
      this.verifyCode(param)
    } else{
      const errorParam = this.route.snapshot.queryParamMap.get('error');
      if(errorParam == 'access_denied'){
       
        setTimeout(() => {
          window.opener = self;
          window.close();
        }, 500)
        
      }
      
    }
  }

  verifyCode(code : string) {
    this.authService.gmailVerifyCode(code).subscribe(
      (resp) => {
        if(resp.responseCodeJson.code == 200){
          // console.log("token res:  ",resp.object);
          this.message = 'login successfully'
          localStorage.setItem('ssoStatus', JSON.stringify(resp.object));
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
