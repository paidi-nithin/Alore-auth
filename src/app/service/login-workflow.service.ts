import { Injectable } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { NotificationEnum } from '../interface/enum/notification-enum';
import { AuthService } from './auth.service';
import { NotificationService } from './notification.service';
import { MatDialog } from '@angular/material/dialog';
import { UpdateProfileComponent } from '../pages/update-profile/update-profile.component';
import { SaveCouponComponent } from '../pages/update-profile/save-coupon/save-coupon.component';

@Injectable({
  providedIn: 'root'
})
export class LoginWorkflowService {

  invalidMailList: string[] = [
    'gmail.com',
    'yahoo.com',
    'hotmail.com',
    'aol.com',
    'hotmail.co.uk',
    'hotmail.fr',
    'msn.com',
    'yahoo.fr',
    'wanadoo.fr',
    'orange.fr',
    'comcast.net',
    'yahoo.co.uk',
    'yahoo.com.br',
    'yahoo.co.in',
    'live.com',
    'rediffmail.com',
    'free.fr',
    'gmx.de',
    'web.de',
    'yandex.ru',
    'ymail.com',
    'libero.it',
    'outlook.com',
    'uol.com.br',
    'bol.com.br',
    'mail.ru',
    'cox.net',
    'hotmail.it',
    'sbcglobal.net',
    'sfr.fr',
    'live.fr',
    'verizon.net',
    'live.co.uk',
    'googlemail.com',
    'yahoo.es',
    'ig.com.br',
    'live.nl',
    'bigpond.com',
    'terra.com.br',
    'yahoo.it',
    'neuf.fr',
    'yahoo.de',
    'alice.it',
    'rocketmail.com',
    'att.net',
    'laposte.net',
    'facebook.com',
    'bellsouth.net',
    'yahoo.in',
    'hotmail.es',
    'charter.net',
    'yahoo.ca',
    'yahoo.com.au',
    'rambler.ru',
    'hotmail.de',
    'tiscali.it',
    'shaw.ca',
    'yahoo.co.jp',
    'sky.com',
    'earthlink.net',
    'optonline.net',
    'freenet.de',
    't-online.de',
    'aliceadsl.fr',
    'virgilio.it',
    'home.nl',
    'qq.com',
    'telenet.be',
    'me.com',
    'yahoo.com.ar',
    'tiscali.co.uk',
    'yahoo.com.mx',
    'voila.fr',
    'gmx.net',
    'mail.com',
    'planet.nl',
    'tin.it',
    'live.it',
    'ntlworld.com',
    'arcor.de',
    'yahoo.co.id',
    'frontiernet.net',
    'hetnet.nl',
    'live.com.au',
    'yahoo.com.sg',
    'zonnet.nl',
    'club-internet.fr',
    'juno.com',
    'optusnet.com.au',
    'blueyonder.co.uk',
    'bluewin.ch',
    'skynet.be',
    'sympatico.ca',
    'windstream.net',
    'mac.com',
    'centurytel.net',
    'chello.nl',
    'live.ca',
    'aim.com',
    'bigpond.net.au',
  ]
  timeout: any = null;
  // resendEmail = new BehaviorSubject<boolean>(false);
  resendVerification = new BehaviorSubject<boolean>(false);
  userEmail = new BehaviorSubject<string>('');
  submitButton = new BehaviorSubject<boolean>(false);
  isPlanSected = new BehaviorSubject<boolean>(false);

  constructor(
    private authService : AuthService,
    private router: Router,
    private notificationService : NotificationService,
    private activateRoute: ActivatedRoute,
    private dialog: MatDialog,    
  ) { }

  // ngOnInit(): void {
  //   this.resendVerification
  // }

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
        console.log('response in loginworkflow validate user: ',resp);  
        switch (resp.reqid) {
          case 1:
            this.checkDomain(token, returnUrl);
            break;

          case 2:
            // "Invitation not accepted" :- ask to accept invite or resend the link.
            this.submitButton.next(false)
            localStorage.clear();
            this.notificationService.addNotification(
                'Invitation has not been accepted yet',
                'info',
                NotificationEnum.WARNING,
            );
         
            break;

          case 3:
            // "not valid email" :- send link api called.
            this.submitButton.next(false)
            this.authService.tempSignUpUser.next({
              token: token,
              inputValue
            });
            localStorage.clear();
            this.notificationService.addNotification(
              'You are not signed-up',
              'Please sign-up first',
              NotificationEnum.WARNING,
             );
            break;

          case 4:
            // success
            // show dashboard (screen not ready yet)
            // redirect to dashboard
            //if return url exist it will redirect back
            this.submitButton.next(false)
            if (returnUrl) {
              this.gotoUrl(token, returnUrl);
            }
            else {
              // this.router.navigateByUrl('dashboard');
              if (url) {
                window.location.href = 'https://'+url
              } else {
                const usrCompObj =  JSON.parse(localStorage.getItem('usrCompObj') || '{}')
                localStorage.setItem('usrCompObj', JSON.stringify({
                  ...usrCompObj,
                  email: this.userEmail.value
                }));
                this.router.navigateByUrl('dashboard')
              }
            }
            break;

          case 5:
            // "get approval from admin" :- ask ur admin to accept invite.
            this.submitButton.next(false);
            localStorage.clear();
            if (resp.responseCodeJson.message === 'get approval from admin') {
           
                // this.resendEmail.next(true)

                // localStorage.clear();
                this.notificationService.addNotification(
                  'Email not verified by admin yet, please check your inbox',
                  'info',
                  NotificationEnum.WARNING,
         
                );
              
              this.router.navigateByUrl('request-approval')
            } 
            break;

            // case 6:
              // this.openCouponPopup();
            //   break;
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
    // localStorage.clear();
    setTimeout( () => {
      const url = 'https://'+host+'/chk-credentials/1/1/1?token=' + token
      //window.open('','_self','_blank')
      document.location.href = url
    }, 500);
  }

  openCouponPopup(){
    const dialog = this.dialog.open(SaveCouponComponent, {
      backdropClass: 'backdrop-background',
      disableClose: true

    });
  }

}
