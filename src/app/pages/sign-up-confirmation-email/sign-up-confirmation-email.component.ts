import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';


@Component({
  selector: 'app-sign-up-confirmation-email',
  templateUrl: './sign-up-confirmation-email.component.html',
  styleUrls: ['./sign-up-confirmation-email.component.scss']
})
export class SignUpConfirmationEmailComponent implements OnInit {

  constructor(
    public authService : AuthService,
  ) { }

  ngOnInit(): void {
    const tempToken = this.authService.tempSignUpUser.value;
    // console.log(tempToken)
    if (tempToken?.token) {
      // this.sendEmailVerification()
    }
  }

  // sendEmailVerification() {
  //   const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}')
  //   this.authService.sendEmailVerification(usrCompObj.token).subscribe((resp) => {

  //   })
  // }

  redirectToAlore() {
    window.location.href = 'https://alore.io/'
  }

}
