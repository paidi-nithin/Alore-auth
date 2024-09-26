import { A } from '@angular/cdk/keycodes';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationEnum } from 'src/app/interface/enum/notification-enum';
import { AuthService } from 'src/app/service/auth.service';
import { DashboardLayoutNotificationService } from 'src/app/service/dashboard-layout-notification.service';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';
import { NotificationService } from 'src/app/service/notification.service';

@Component({
  selector: 'app-request-approval',
  templateUrl: './request-approval.component.html',
  styleUrls: [
    './request-approval.component.scss',
    '../../../assets/style/main-layout.scss'
  ]
})
export class RequestApprovalComponent implements OnInit {

  mailName : string = ''
  listLoader: boolean = false
  userList: any[] = []
  selectedTeam: any
  tempToken!: string
  returnUrl: string = ''
  iterations = Array(6).fill(0);

  constructor(
    private authService : AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private notificationService : DashboardLayoutNotificationService,
    private loginWorkflow: LoginWorkflowService
  ) { }

  ngOnInit(): void {
    // const url = this.route.snapshot.queryParamMap.get('returnto');
    
    this.returnUrl = localStorage.getItem('returnUrl') || '';

    this.tempToken = JSON.parse(localStorage.getItem('usrCompObj') || '{}').token
    this.getGroupList()
  }

  // getUserDetail() {
  //   this.authService.getUserDetail(this.tempToken).subscribe((resp : any) => {
  //     if (resp?.object.emailId) {
  //       const email = resp.object.emailId.split('@')
  //       console.log(email)
  //       this.mailName = email[1] || ''
  //     }
  //   })
  // }

  getGroupList() {
    this.listLoader=true;
    this.authService.getAllTeam(this.tempToken).subscribe(
      (resp : any) => {
        this.listLoader = false
        if (resp.responseCodeJson.code === 200) {

          const email = resp.list[0].emailId.split('@');
          this.mailName = email[1] || ''
          this.userList = resp.list.map((obj : any) => {
            return {
              selected: true,
              role: 4,
              ...obj,
              filteredEmail : this.addEmailFilter(obj.emailId),
              userName: obj.firstName && obj.lastName ?
                obj.firstName+' '+obj.lastName :
                obj.emailId
            }
          })
        } else {
          this.notificationService.addNotification(
            resp.responseCodeJson.message,
            'info',
            NotificationEnum.INFO
          );
          this.router.navigate(['']);
        }
      },
      (error) => {
        this.notificationService.addNotification(
          'invalid user token',
          'info',
          NotificationEnum.INFO
        );
        this.router.navigate(['']);
      }
    )
  }

  getUserAcronym(userName : string) {
    let splittedName = userName.split(' ')
    if (splittedName.length <= 1) {
      splittedName = userName.split('@')
    }
    const firstName = splittedName[0].toUpperCase()
    const lastName = splittedName[1].toUpperCase()
    if (firstName && lastName) {
      return firstName[0]+lastName[0]
    } else {
      return ''
    }
  }

  submitRequest(){

    this.authService.requestApproval(this.selectedTeam, this.tempToken)
    .subscribe((resp : any) => {
      if (resp.responseCodeJson.code === 200) {
        if(this.returnUrl != '' && this.returnUrl){
          this.router.navigateByUrl('sign-up-confirmation-email?returnto=' + this.returnUrl)

        } else{
          this.router.navigateByUrl('sign-up-confirmation-email')

        }
        
      } else {
        this.notificationService.addNotification(
          resp.responseCodeJson.message,
          'info',
          NotificationEnum.INFO
        );
      }
    })
  }

  addEmailFilter(email : string) {
    const splittedEmail : string[] = email.split('@')
    const nameArray : string = splittedEmail[0]
    let filteredName : string = '';
    for (var i = 0; i < nameArray.length; i++) {
      if ( i === 0 || i === nameArray.length - 1) {
        filteredName += nameArray[i]
      } else {
        filteredName += '*'
      }
    }
    return filteredName + '@' + splittedEmail[1]
  }

  addNewTeam(){
    this.authService.addNewTeam(this.tempToken).subscribe((resp : any) => {
      if (resp.responseCodeJson.code === 200) {
        if (this.returnUrl && this.returnUrl !='') {
          this.router.navigateByUrl('team-invite?returnto=' + this.returnUrl)
        } else {
          this.router.navigateByUrl('team-invite')
        }
      } else {
        this.notificationService.addNotification(
          resp.responseCodeJson.message,
          'info',
          NotificationEnum.INFO
        );
      }
    })
  }
}
