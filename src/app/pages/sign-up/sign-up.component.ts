import {
  AfterViewInit,
  Component,
  ElementRef,
  OnInit,
  ViewChild,
} from '@angular/core';
import { FormBuilder, FormControlStatus, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
import { CommonService } from 'src/app/service/common.service';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';
import { IPasswordValidator } from '../../interface/password-validator';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: [
    './sign-up.component.scss',
    '../../../assets/style/main-layout.scss',
  ],
})
export class SignUpComponent implements OnInit {
  errorMessage: string = '';
  isEmailInValid: boolean = false;
  isPasswordInValid: boolean = false;
  passwordValidator: IPasswordValidator[] = [
    {
      status: false,
      label: '1 uppercase chars',
    },
    {
      status: false,
      label: '1 lowercase chars',
    },
    {
      status: false,
      label: '1 special chars',
    },
    {
      status: false,
      label: '1 number',
    },
    {
      status: false,
      label: 'min 8 chars',
    },
  ];
  signupDone: boolean = false;
  headerToken: string = '';
  returnUrl: string = '';

  formControl = this.fb.group({
    email: [null, [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private activateRoute: ActivatedRoute,
    private commonService : CommonService,
    private loginWorkflow: LoginWorkflowService
  ) {}

  ngOnInit(): void {
    const url = this.activateRoute.snapshot.queryParamMap.get('returnto');
    this.returnUrl = url || '';

    this.validatePassword();
    this.getApplicationToken();

    this.formControl.valueChanges.subscribe((value) => {
      this.errorMessage = '';
    });

    this.formControl
      .get('email')
      ?.statusChanges.subscribe((value: FormControlStatus) => {
        this.isEmailInValid = value === 'INVALID';
      });

    this.formControl
      .get('password')
      ?.statusChanges.subscribe((value: FormControlStatus) => {
        this.isPasswordInValid = value === 'INVALID';
      });
  }

  signUp() {
    const formValue = this.formControl.value;
    const payload = {
      email: formValue.email,
      enabled: 'true',
      username: formValue.email,
      credentials: [
        {
          type: 'password',
          value: formValue.password,
          temporary: false,
        },
      ],
    };
    this.authService.signUp(payload, this.headerToken).subscribe(
      (resp) => {
        this.signIn();
      },
      (error) => {
        this.formControl.controls['email'].setErrors({
          invalid: true,
        });
        this.errorMessage = error.error.errorMessage + 'or try to sign in';
      }
    );
  }

  signIn() {
    const formValue = this.formControl.value;
    this.authService.signIn(formValue).subscribe(
      (resp) => {
        if (resp?.access_token) {
          // if returnto parameter exist it will be redirect back, else normal validation will be executed
          if (this.returnUrl) {
            const url = 'https://blaze.alore.io/chk-credentials/1/1/' + resp?.access_token
            document.location.href = url
          } else {
            const usrCompObj = {
              token : btoa(resp?.access_token)
            }
            localStorage.setItem('usrCompObj', JSON.stringify(usrCompObj));
            this.loginWorkflow.validateUser(resp.access_token, this.formControl.value)
          }
        } else {
          this.triggerFormError(
            resp?.error_description || ''
          )
        }
      },
      (error) => {
        this.triggerFormError(
          error?.error?.error_description || ''
        )
      }
    );
  }

  getApplicationToken() {
    this.authService.getApplicationToken('Blaze-alore').subscribe((resp) => {
      this.headerToken = resp.access_token;
    });
  }

  triggerFormError(message: string) {
    this.formControl.setErrors({ invalid: true });
    this.errorMessage = message;
  }

  validatePassword(): void {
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
      // min 8 length validation
      this.passwordValidator[4].status = value.length >= 8;

      console.log(value.length, value);
      this.passwordValidator.forEach((obj: IPasswordValidator) => {
        if (!obj.status) {
          emailcontrol.setErrors({ error: true });
        }
      });
    });
  }

  controlStatus(controlName: string): boolean {
    return this.formControl.controls[controlName].valid;
  }
}
