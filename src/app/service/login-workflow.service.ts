import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { AuthService } from './auth.service';
import { CommonService } from './common.service';

@Injectable({
  providedIn: 'root'
})
export class LoginWorkflowService {
  resendEmail = new BehaviorSubject<boolean>(false);

  constructor(
    private authService : AuthService,
    private commonService : CommonService,
    private router: Router,
  ) { }

  validateUser(token: string, inputValue? : any) {
    // storing user login token
    const usrCompObj = {
      token : token
    }
    localStorage.setItem('usrCompObj', JSON.stringify(usrCompObj));
    
    // validating user login token
    this.authService.validateUser(token).subscribe((resp) => {
      switch (resp.reqid) {
        case 1:
          this.checkDomain(token);
          break;
        case 2:
          // "Invitation not accepted" :- ask to accept invite or resend the link.
          this.commonService.openAlert(
            'Info',
            'Please verify your e-mail id to proceed further',
            'purple',
            'info'
          );
          break;
        case 3:
          // "not valid email" :- send link api called.
          this.authService.tempSignUpUser.next({
            token: token,
            inputValue
          });
          this.router.navigate(['../sign-up-confirmation']);
          break;
        case 4:
          // success
          // show dashboard (screen not ready yet)
          // redirect to dashboard
          this.router.navigateByUrl('dashboard');
          break;
        case 5:
          // "get approval from admin" :- ask ur admin to accept invite.
          this.resendEmail.next(true)
          this.commonService.openAlert(
            'Info',
            'Please ask your admin to accept invitation',
            'purple',
            'info'
          );
          break;

        default:
          break;
      }
    });
  }

  checkDomain(token : string) {
    this.authService.checkDomain(token).subscribe((resp) => {
      switch (resp.reqid) {
        case 1:
          // show invite teammate screen
          this.router.navigateByUrl('team-invite')
          break;
        case 2:
          this.router.navigateByUrl('request-approval')
          break;
        default:
          break;
      }
    });
  }
}
