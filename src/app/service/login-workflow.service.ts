import { Injectable } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { AuthService } from './auth.service';
import { NotificationService } from './notification.service';

@Injectable({
  providedIn: 'root'
})
export class LoginWorkflowService {
  resendEmail = new BehaviorSubject<boolean>(false);
  submitButton = new BehaviorSubject<boolean>(false);

  constructor(
    private authService : AuthService,
    private router: Router,
    private notificationService : NotificationService,
    private activateRoute: ActivatedRoute
  ) { }

  validateUser(token: string, returnUrl : string, inputValue? : any,) {
    // storing user login token
    const url = this.activateRoute.snapshot.queryParamMap.get('returnto');
    const redirect = this.activateRoute.snapshot.queryParamMap.get('redirectTo');

    if (!url || this.router.url.includes('sign-up') || redirect) {
      const usrCompObj = {
        token : token
      }
      localStorage.setItem('usrCompObj', JSON.stringify(usrCompObj));
    }

    if (redirect) {
      return this.router.navigateByUrl('user-approval')
    } else {
      // validating user login token
      return this.authService.validateUser(token).subscribe((resp) => {
        switch (resp.reqid) {
          case 1:
            this.checkDomain(token, returnUrl);
            break;
          case 2:
            // "Invitation not accepted" :- ask to accept invite or resend the link.
            this.submitButton.next(false)
            this.notificationService.addNotification(
              'Please verify your e-mail id to proceed further',
              'info',
              'info-rocket'
            )
            break;
          case 3:
            // "not valid email" :- send link api called.
            this.submitButton.next(false)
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
            //if return url exist it will redirect back
            this.submitButton.next(false)
            if (returnUrl) {
              this.gotoUrl(token, returnUrl);
            } else {
              // this.router.navigateByUrl('dashboard');
              window.location.href = 'https://alore.io'
            }
            break;
          case 5:
            // "get approval from admin" :- ask ur admin to accept invite.
            this.submitButton.next(false)
            this.resendEmail.next(true)
            this.notificationService.addNotification(
              'Please ask your admin to accept invitation',
              'info',
              'info-rocket'
            )
            break;
  
          default:
            break;
        }
      });
    }
  }

  checkDomain(token : string, returnUrl : string) {
    this.authService.checkDomain(token).subscribe((resp) => {
      this.submitButton.next(false)
      switch (resp.reqid) {
        case 1:
          // show invite teammate screen
          if (returnUrl) {
            this.router.navigateByUrl('team-invite?returnto=' + returnUrl)
          } else {
            this.router.navigateByUrl('team-invite')
          }
          break;
        case 2:
          if (returnUrl) {
            this.router.navigateByUrl('request-approval?returnto=' + returnUrl)
          } else {
            this.router.navigateByUrl('request-approval')
          }
          break;
        default:
          break;
      }
    });
  }

  gotoUrl(token : string, host : string) {
    localStorage.clear()
    setTimeout( () => {
      const url = 'https://'+host+'/chk-credentials/1/1/1?token=' + token
      document.location.href = url
    }, 500);
  }
}
