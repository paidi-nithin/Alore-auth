import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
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
    private authService : AuthService
  ) { }

  ngOnInit(): void {
    const param = this.route.snapshot.queryParamMap.get('code')
    if (param) {
      this.verifyCode(param)
    }
  }

  verifyCode(code : string) {
    this.authService.gmailVerifyCode(code).subscribe(
      (resp) => {
        localStorage.setItem('verifyStatus', '1')
        setTimeout(() => {
          window.opener = self;
          window.close();
        },3000)
      },
      (error) => {
        window.opener = self;
        window.close();
      }
    )
  }

}
