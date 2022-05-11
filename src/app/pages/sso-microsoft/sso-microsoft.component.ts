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
