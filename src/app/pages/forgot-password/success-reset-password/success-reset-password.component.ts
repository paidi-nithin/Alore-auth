import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-success-reset-password',
  templateUrl: './success-reset-password.component.html',
  styleUrls: [
    './success-reset-password.component.scss',
    '../../../../assets/style/main-layout.scss']
})
export class SuccessResetPasswordComponent implements OnInit {
  returnUrl: any;

  constructor(
    private router: Router,
  ) { }

  ngOnInit(): void {
    this.returnUrl = localStorage.getItem('returnUrl') || '';
  }

  redirectoSigninpage(){
    if (this.returnUrl != '' && this.returnUrl) {
      this.router.navigateByUrl(`/?returnto=${this.returnUrl}`);
    } else {
      this.router.navigate(['']);
    }

  }

}
