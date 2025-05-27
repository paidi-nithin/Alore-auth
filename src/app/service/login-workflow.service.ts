import { Injectable, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BehaviorSubject, Subject } from 'rxjs';
import { NotificationEnum } from '../interface/enum/notification-enum';
import { AuthService } from './auth.service';
import { NotificationService } from './notification.service';
import { MatDialog } from '@angular/material/dialog';
import { UpdateProfileComponent } from '../pages/update-profile/update-profile.component';
import { SaveCouponComponent } from '../pages/update-profile/save-coupon/save-coupon.component';
import { DashboardLayoutNotificationService } from './dashboard-layout-notification.service';
import { environment } from 'src/environments/environment';
import { UserInfoService } from './userInfo.service';
import { UserTeamInfoService } from './user-team-info.service';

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
  skipButton = new BehaviorSubject<boolean>(false) // for user approval loader

  // strogin the validate call values
  rv_Token: any;
  rv_returnurl: any;
  userPermission: any;


  constructor(
    private authService: AuthService,
    private router: Router,
    private notificationService: DashboardLayoutNotificationService,
    private activateRoute: ActivatedRoute,
    private dialog: MatDialog,
    private teamInfoService:UserTeamInfoService
  ) { }

  ngOnInit(): void {
    
  }

  retriveInfo(token:any): Promise<boolean> {
    return new Promise((resolve, reject) => {

      this.teamInfoService.retriveTeaminfoWithToken(token).subscribe(
        (res: any) => {
          if (res.responseCodeJson.code === 200) {
            
            resolve(true);
          } else {
            resolve(false);
          }
        },
        (error) => {
          reject(false);
        }
      );
    });
  }
  

  validateUser(token: string, returnUrl: string, source?: any, inputValue?: any,) {

    this.rv_Token = token;
    this.rv_returnurl = returnUrl;
    this.skipButton.next(true)
    // storing user login token
    const url = this.activateRoute.snapshot.queryParamMap.get('returnto');
    // console.log("return to url",url)
    const redirect = this.activateRoute.snapshot.queryParamMap.get('redirectTo');
    // console.log("redirect to url",redirect)


    if (!url || source == 'signup' || redirect) {

      const usrCompObj = {
        token: token
      }
      localStorage.setItem('usrCompObj', JSON.stringify(usrCompObj));
    }
    

    if (redirect) {
      return this.router.navigateByUrl('user-approval')
    }
    else {
      const usrCompObj = {
        token: token
      }
      localStorage.setItem('usrCompObj', JSON.stringify(usrCompObj));
      // validating user login token
      // console.log("token from the billing page",token);
      return this.authService.validateUser(token).subscribe(async (resp) => {
       
        if (resp.responseCodeJson.code == 200) {
          const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}')
          localStorage.setItem('usrCompObj', JSON.stringify({
            ...usrCompObj,
            token: token,
            userid: resp.object.userId,
            onBoarding:resp.object.guideSteps
          }));
          const logoutsavedStatus = localStorage.getItem('LogoutSavedStatus');
          if (!logoutsavedStatus && source != 'signup') {
            this.authService.saveActivity(0,token).subscribe((resp: any) => {
              if (resp.responseCodeJson.code == 200) {
                localStorage.setItem('LogoutSavedStatus', 'true');
              }
            });


          }
        }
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
            if (source != 'signup') {
              localStorage.clear();
              this.notificationService.addNotification(
                'You are not signed-up',
                'Please sign-up first',
                NotificationEnum.WARNING,
              );
            }


            break;

          case 4:
            // success
            // show dashboard (screen not ready yet)
            // redirect to dashboard
            //if return url exist it will redirect back
           
            this.getuserRole(token, returnUrl, url, resp, 'OnBoardComplete')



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
          // if the user didn't have any plan 
          // need to redirect it to billing page
          case 6:

            this.getuserRole(token, returnUrl, url, resp, 'No-active-paln');

            // if (returnUrl != '' && returnUrl == environment.scrapperURl) {
            //   if (token && returnUrl) {
            //     this.gotoUrl(token, returnUrl);
            //   }
            // } else {
            //   localStorage.setItem('sidebar', 'true');
            //   this.router.navigateByUrl('/dashboard/plans');
            // }



            break;
          case 7:
            // Profile deleted - notify the user  to sign up again
            this.submitButton.next(false);
            this.notificationService.addNotification(
              'Your profile has  deleted. Please sign up again.',
              'info',
              NotificationEnum.WARNING
            );
            break;
          default:
            break;
        }
      });
    }
  }



  checkDomain(token: string, returnUrl: string) {
    this.authService.checkDomain(token).subscribe((resp) => {
      this.submitButton.next(false)
      // console.log(resp.reqid)
      switch (resp.reqid) {
        case 0:

          // this.notificationService.addNotification(
          //   resp.responseCodeJson.message,
          //   'info',
          //   NotificationEnum.WARNING,
          // );
          break;
        case 1:
          // show invite teammate screen
          if (returnUrl != '' && returnUrl) {
            this.router.navigateByUrl('team-invite?returnto=' + returnUrl)
          } else {
            this.router.navigateByUrl('team-invite')
          }
          break;
        case 2:
          console.log(returnUrl)
          // if (returnUrl != '' && returnUrl) {
          //   this.router.navigateByUrl('request-approval?returnto=' + returnUrl)
          // } else {
            this.router.navigateByUrl('request-approval')
          // }
          break;

        default:
          break;
      }
    });
  }

  gotoUrl(token: string, host: string) {
  setTimeout(() => {
    // Check if the host is localhost and use appropriate protocol
    const protocol = host.includes('localhost') ? 'http://' : 'https://';
    const url = protocol + host + '/chk-credentials/1/1/1?token=' + token;
    //window.open('','_self','_blank')
    document.location.href = url;
  }, 500);
}

  openCouponPopup() {
    const dialog = this.dialog.open(SaveCouponComponent, {
      backdropClass: 'backdrop-background',
      disableClose: true
    });
  }


  getuserRole(token: any, returnUrl: any, url: any, validateResp: any, status: any) {
    this.authService.getUserRole(token).subscribe((resp: any) => {
      if (resp.responseCodeJson.code == 200) {
        this.userPermission = resp.object;
        this.checkForsetupStatus(token, returnUrl, url, validateResp, status)
        const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}')
        localStorage.setItem('usrCompObj', JSON.stringify({
          ...usrCompObj,
          role: this.userPermission
        }));
       }
      //  else{
      //   this.userPermission = 1;
      //   this.checkForsetupStatus(token, returnUrl, url, validateResp, status)
      //   const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}')
      //   localStorage.setItem('usrCompObj', JSON.stringify({
      //     ...usrCompObj,
      //     role: this.userPermission
      //   }));

      // } 
    })

  }

  checkForsetupStatus(token: any, returnUrl: any, url: any, validateResp: any, status: any) {
    var onboardStep = validateResp.object.onboardStep
    if (this.userPermission == 1) {
      if (onboardStep < 6) {
        this.router.navigateByUrl('/user-setup');
      } else {
        if (status != 'No-active-paln') {
          this.successfullloginState(token, returnUrl, url)
        } else {
          this.billingstate(returnUrl, token)
        }
      }
    } else {
      if (onboardStep < 5) {
        this.router.navigateByUrl('/user-setup')
      } else {
        if (status != 'No-active-paln') {
          this.successfullloginState(token, returnUrl, url)
        } else {
          this.billingstate(returnUrl, token)
        }

      }


    }


  }

  // successfullloginState(token: any, returnUrl: any, url: any) {
  //   if (token && returnUrl && returnUrl != '') {
  //     this.gotoUrl(token, returnUrl);
  //   }
  //   else {
  //     // this.router.navigateByUrl('dashboard');
  //     if (url) {
  //       window.location.href = 'https://' + url
  //     } else {
  //       const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}')
  //       localStorage.setItem('usrCompObj', JSON.stringify({
  //         ...usrCompObj,
  //         email: this.userEmail.value
  //       }));
  //       this.router.navigateByUrl('dashboard')
  //     }
  //   }
  // }
  async successfullloginState(token: any, returnUrl: any, url: any): Promise<void> {
    // Check if `retriveInfo` returns true before proceeding
    const infoRetrieved = await this.retriveInfo(token);
    console.log(infoRetrieved);
    if (infoRetrieved) {
      this.submitButton.next(false);
      if (token && returnUrl && returnUrl !== '') {
        this.gotoUrl(token, returnUrl);
      } else {
        if (url) {
          window.location.href = 'https://' + url;
        } else {
          const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}');
          localStorage.setItem('usrCompObj', JSON.stringify({
            ...usrCompObj,
            email: this.userEmail.value
          }));
          this.router.navigateByUrl('dashboard');
        }
      }
    } else {
      this.router.navigateByUrl('/user-organization-info')
    }
  }
  

  billingstate(returnUrl: any, token: any) {
    this.submitButton.next(false);
    if (returnUrl != '' && returnUrl == environment.scrapperURl) {
      if (token && returnUrl) {
        this.gotoUrl(token, returnUrl);
      }
    } else {
      localStorage.setItem('sidebar', 'true');
      this.router.navigateByUrl('/dashboard/plans');
    }
  }





}
