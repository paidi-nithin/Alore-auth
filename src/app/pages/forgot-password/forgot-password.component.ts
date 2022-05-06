import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IPasswordValidator } from 'src/app/interface/password-validator';
import { AuthService } from 'src/app/service/auth.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: [
    './forgot-password.component.scss',
    '../../../assets/style/main-layout.scss',
  ]
})

export class ForgotPasswordComponent implements OnInit {

  formControl = this.fb.group({
    password: ['', Validators.required],
    validatePassword: ['', Validators.required],
  });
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
  returnUrl : string = ''

  constructor(
    private authService : AuthService,
    private fb: FormBuilder,
    private route : ActivatedRoute,
    private router : Router
  ) { }

  ngOnInit(): void {
    const url = this.route.snapshot.queryParamMap.get('returnto')
    this.returnUrl = url || ''

    this.validatePassword()
  }

  resetPassword() {
    
  }

  validatePassword() {
    const passwordControl = this.formControl.controls['password'];
    const passwordValidationControl = this.formControl.controls['validatePassword'];
    passwordControl.valueChanges.subscribe((value: string) => {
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
          passwordControl.setErrors({ error: true });
        }
      });
    });

    passwordValidationControl.valueChanges.subscribe((value : string) => {
      if (passwordControl.value !== passwordValidationControl.value) {
        passwordValidationControl.setErrors({ error: true });
      }
    })
  }
  controlStatus(controlName : string) {
    return this.formControl.controls[controlName].valid
  }
}
