import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';

@Component({
  selector: 'app-sign-up-confirmation',
  templateUrl: './sign-up-confirmation.component.html',
  styleUrls: ['./sign-up-confirmation.component.scss'],
})
export class SignUpConfirmationComponent implements OnInit {
  success: boolean = true;
  returnUrl: string = '';

  constructor(
    public authService : AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const url = this.route.snapshot.queryParamMap.get('returnto');
    this.returnUrl = url || '';

    const tempToken = this.authService.tempSignUpUser.value
    if (tempToken?.token) {
      // this.sendEmailVerification()
    }
  }

  // sendEmailVerification() {
  //   const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}')
  //   this.authService.sendEmailVerification(usrCompObj.token).subscribe((resp) => {
  //     console.log(resp)
  //   })
  // }

  signIn() {
    // this.authService.signIn(this.authService.tempSignUpUser.value).subscribe((resp) => {
    //   if (resp?.access_token) {
    //     if (this.returnUrl) {
    //       const url = this.returnUrl + '/chk-credentials/1/1/' + resp.access_token
    //       document.location.href = url
    //     } else {
    //       window.location.href = 'https://alore.io'
    //     }
    //   }
    // })
    if (this.returnUrl) {
      // console.log(this.returnUrl)
      window.location.href =  'https://'+this.returnUrl
    } else {
      this.router.navigateByUrl('dashboard')
    }
  }
}
