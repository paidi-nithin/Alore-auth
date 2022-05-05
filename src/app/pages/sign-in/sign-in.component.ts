import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: [
    './sign-in.component.scss',
    '../../../assets/style/main-layout.scss'
  ]
})
export class SignInComponent implements OnInit {

  formControl = this.fb.group({
    email: ['', Validators.required],
    password: ['', Validators.required]
  });
  returnUrl : string = ''

  constructor(
    private authService : AuthService,
    private fb: FormBuilder,
    private route : ActivatedRoute
  ) { }

  ngOnInit(): void {
   const url = this.route.snapshot.queryParamMap.get('returnto')
   this.returnUrl = url || ''
  }

  signIn() {
    this.authService.signIn(this.formControl.value).subscribe((resp) => {
      if (resp?.access_token) {
        const url = 'https://blaze.alore.io/chk-credentials/1/1/' + resp.access_token
        document.location.href = url
      }
    })
  }

  controlStatus(controlName : string) {
    return this.formControl.controls[controlName].valid
  }

}
