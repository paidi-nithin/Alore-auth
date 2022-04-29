import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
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

  constructor(
    private authService : AuthService,
    private fb: FormBuilder,
  ) { }

  ngOnInit(): void {
  }

  signIn() {
    this.authService.signIn(this.formControl.value).subscribe((resp) => {
      alert(JSON.parse(resp))
    })
  }

  controlStatus(controlName : string) {
    return this.formControl.controls[controlName].valid
  }

}
