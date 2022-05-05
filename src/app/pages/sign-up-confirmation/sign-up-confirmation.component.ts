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
    const isOnboard = this.authService.onboardingScreen.value
    if (!isOnboard) {
      this.sendEmailVerification()
    }
    
    // if (!this.authService.tempSignUpUser.value?.token) {
    //   this.router.navigate(['../'])
    // }
  }
  
  sendEmailVerification() {
    const token = this.authService.tempSignUpUser.value?.token
    this.authService.sendEmailVerification(token).subscribe((resp) => {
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
