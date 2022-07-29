import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';

@Component({
  selector: 'app-sign-up-confirmation',
  templateUrl: './sign-up-confirmation.component.html',
  styleUrls: ['./sign-up-confirmation.component.scss'],
})
export class SignUpConfirmationComponent implements OnInit {
  success: boolean = true;

  constructor(
    public authService : AuthService,
    private router : Router
  ) {}

  ngOnInit(): void {
    const tempToken = this.authService.tempSignUpUser.value
    console.log(tempToken)
    if (tempToken?.token) {
      this.sendEmailVerification()
    }
  }

  sendEmailVerification() {
    const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}')
    this.authService.sendEmailVerification(usrCompObj.token).subscribe((resp) => {
      console.log(resp)
    })
  }

  signIn() {
    this.authService.signIn(this.authService.tempSignUpUser.value).subscribe((resp) => {
      if (resp?.access_token) {
        const url = 'https://blaze.alore.io/chk-credentials/1/1/' + resp.access_token
        document.location.href = url
      }
    })
  }
}
