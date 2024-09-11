import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationEnum } from 'src/app/interface/enum/notification-enum';
import { AuthService } from 'src/app/service/auth.service';
import { DashboardLayoutNotificationService } from 'src/app/service/dashboard-layout-notification.service';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';
import { NotificationService } from 'src/app/service/notification.service';
import { UserInfoService } from 'src/app/service/userInfo.service';

@Component({
  selector: 'app-team-invite',
  templateUrl: './team-invite.component.html',
  styleUrls: [
    './team-invite.component.scss',
    '../../../assets/style/main-layout.scss',
  ],
})
export class TeamInviteComponent implements OnInit {

  isEmailExist: boolean = false;
  dataLoader: boolean = false;
  queryParams: string = '';
  teammateList: any[] = []
  inviteButton: boolean = true;
  userList: any[] = [];
  returnUrl: string = '';
  userPermission: any;


  constructor(
    private authService: AuthService,
    private notificationService: DashboardLayoutNotificationService,
    private route: ActivatedRoute,
    private router: Router,
    private usrInfoService: UserInfoService,
    private loginWorkFlow:LoginWorkflowService
  ) { }

  ngOnInit(): void {
        
    this.returnUrl = localStorage.getItem('returnUrl') || '';
    

    this.getTeammate()
  }

  invite(): void {
    const payload = this.userList.map((obj) => {
      return {
        emailId: obj?.emailId || obj?.primaryEmail || obj,
        firstName: obj?.name?.givenName || obj?.primaryEmail || obj,
        lastName: obj?.name?.familyName || obj?.primaryEmail || obj
      }
    })

    // console.log(payload)

    this.authService.sendInvitaionEmail(payload)
      .subscribe((resp) => {
        if (resp.responseCodeJson.code === 200) {

          this.notificationService.addNotification(
            'Invitation email has been sended',
            'success',
            NotificationEnum.INFO
          );

          if (this.returnUrl) {
            window.location.href = 'https://' + this.returnUrl
          } else {
            this.router.navigateByUrl('/dashboard')
          }
          // this.router.navigateByUrl('dashboard')
        } else {
          this.notificationService.addNotification(
            resp.responseCodeJson.message,
            'info',
            NotificationEnum.INFO
          );
        }
      });
  }

  getTeammate() {
    this.dataLoader = true
    this.authService.getTeammates().subscribe((resp: any) => {
      this.dataLoader = false
      if (resp?.object?.users?.length >= 1) {
        this.isEmailExist = true
        this.teammateList = resp?.object?.users?.map((item: any) => {

          if (item.already === true) {
            const newObj = {
              ...item,
              registered: item.already,
              selected: false,
            };
            return newObj;
          }

          else {
            const newObj = {
              ...item,
              registered: item.already,
              selected: true,
            };
            return newObj;
          }

        });
      } else { }
    });
  }

  skipPage() {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
      this.loginWorkFlow.validateUser(
        token,
        this.returnUrl
      )
   
  }

  inviteButtonValidation(selectedUser: any[]) {
    this.userList = selectedUser
    this.inviteButton = selectedUser.length <= 0
  }


  // getuserRole() {
  //   let token = JSON.parse(localStorage.getItem('usrCompObj') || '').token || ''
  //   this.authService.getUserRole(token).subscribe((resp: any) => {
  //     if (resp.responseCodeJson.code == 200) {

  //       this.userPermission = resp.object;
  //       this.checkForsetupStatus()
  //       const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}')
  //       localStorage.setItem('usrCompObj', JSON.stringify({
  //         ...usrCompObj,
  //         role: this.userPermission
  //       }));
  //     }
  //   })

  // }

  // checkForsetupStatus() {
  //   this.usrInfoService.getUserProfile().subscribe((res: any) => {
  //     if (res.responseCodeJson.code == 200) {
  //       var onboardStep = res.object.onboardStep
  //       if (this.userPermission == 1) {
  //         if (onboardStep < 7) {
  //           this.router.navigateByUrl('/user-setup')
  //         } else {
  //           this.redirectdata()
            
  //         }
  //       } else {
  //         if (onboardStep < 6) {
  //           this.router.navigateByUrl('/user-setup')
  //         } else {
  //           this.redirectdata()
           
  //         }


  //       }
  //     }

  //   })

  // }


  // redirectdata(){
  //   const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
  //   if (this.returnUrl) {
  //     setTimeout(() => {
  //       const url = 'https://' + this.returnUrl + '/chk-credentials/1/1/1?token=' + token
  //       document.location.href = url
  //     }, 500);
  //   } else {
  //     this.router.navigateByUrl('dashboard')
  //   }
  // }

}
