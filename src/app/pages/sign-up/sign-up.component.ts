import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';

interface IPasswordValidator {
  status: boolean;
  label: string;
}

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: [
    './sign-up.component.scss',
    '../../../assets/style/main-layout.scss',
  ],
})
export class SignUpComponent implements OnInit {
  passwordValidator: IPasswordValidator[] = [
    {
      status: false,
      label: '1 uppercase character',
    },
    {
      status: false,
      label: '1 lowercase character',
    },
    {
      status: false,
      label: '1 special character',
    },
    {
      status: false,
      label: '1 number',
    },
  ];
  signupDone: boolean = false;
  headerToken : string = ''
  returnUrl : string = ''

  formControl = this.fb.group({
    email: [null, [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    private authService : AuthService,
    private router : Router,
    private activateRoute : ActivatedRoute
  ) {}

  ngOnInit(): void {
    const url = this.activateRoute.snapshot.queryParamMap.get('returnto')
    this.returnUrl = url || ''

    this.validatePassword()
    this.getApplicationToken()
  }

  signUp() {
    const formValue = this.formControl.value
    const payload = {
      email: formValue.email,
      enabled: "true",
      username: formValue.email,
      credentials: [
          {
              type: "password",
              value: formValue.password,
              temporary: false
          }
      ]
    }
    this.authService.signUp(payload, this.headerToken).subscribe((resp) => {
      this.authService.tempSignUpUser.next(formValue)
      this.router.navigate(['../sign-up-confirmation'])
    })
  }

  getApplicationToken() {
    this.authService.getApplicationToken('Blaze-alore').subscribe((resp) => {
      this.headerToken = resp.access_token
    })
  }

  validatePassword() {
    const emailcontrol = this.formControl.controls['password'];
    emailcontrol.valueChanges.subscribe((value: string) => {
      // uppercase validation
      this.passwordValidator[0].status = /^(?=.*[A-Z]).*$/.test(value);
      // lowercase validation
      this.passwordValidator[1].status = /^(?=.*[a-z]).*$/.test(value);
      // number validation
      this.passwordValidator[3].status = /^(?=.*[0-9]).*$/.test(value);
      // symbol validation
      this.passwordValidator[2].status =
        /^(?=.*[~`!@#$%^&*()--+={}\[\]|\\:;"'<>,.?/_₹]).*$/.test(value);

      this.passwordValidator.forEach((obj: IPasswordValidator) => {
        if (!obj.status) {
          emailcontrol.setErrors({ error: true });
        }
      });
    });
  }

  controlStatus(controlName : string) {
    return this.formControl.controls[controlName].valid
  }
}
