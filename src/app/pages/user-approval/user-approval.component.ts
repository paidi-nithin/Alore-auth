import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationEnum } from 'src/app/interface/enum/notification-enum';
import { AuthService } from 'src/app/service/auth.service';
import { DashboardLayoutNotificationService } from 'src/app/service/dashboard-layout-notification.service';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';
import { NotificationService } from 'src/app/service/notification.service';

@Component({
  selector: 'app-user-approval',
  templateUrl: './user-approval.component.html',
  styleUrls: [
    './user-approval.component.scss',
    '../../../assets/style/main-layout.scss'
  ]
})
export class UserApprovalComponent implements OnInit {

  token: string = ''
  totalUserSelected: number = 0
  userList: any[] = []
  loader: boolean = false;
  skiploader:any=false;
  listLoader: boolean = true;
  returnUrl: string = '';
  roles: any[] = [
    {
      label : 'Super Admin',
      id : 1
    },
    {
      label : 'Admin',
      id : 2
    },
    {
      label : 'Editor',
      id : 4
    },
    {
      label : 'Viewer',
      id : 5
    },
  ]

  constructor(
    private authService : AuthService,
    private router: Router,
    private notificationService : DashboardLayoutNotificationService,
    private route: ActivatedRoute,
    public loginWorkflow: LoginWorkflowService
  ) { }

  ngOnInit(): void {
    const url = localStorage.getItem('returnUrl') || ''
    this.returnUrl = url || '';

    const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}')
    this.token = usrCompObj?.token
    this.getApprovalList()
  }

  getApprovalList() {
    this.authService.getApprovalList(this.token).subscribe((resp : any) => {
      this.listLoader = false
      if (resp.responseCodeJson.code === 200) {
        this.userList = resp.list.map((obj : any) => {
          return {
            selected: true,
            approvalId: obj.approvalId,
            role: 4,
            ...obj.users,
            userName: obj.users.firstName && obj.users.lastName ?
              obj.users.firstName+' '+obj.users.lastName :
              obj.users.emailId
            
          }
        })
        this.totalUserSelected = this.userList.length
      } else {
        this.notificationService.addNotification(
          resp.responseCodeJson.message,
          'info',
          NotificationEnum.INFO
        );
        this.router.navigate(['']);
      }
    })
  }

  getDateDifference(date: string): string {
    let todayDate = new Date();
    let sentOnDate = new Date(date);
    sentOnDate.setDate(sentOnDate.getDate());
    let differenceInTime = todayDate.getTime() - sentOnDate.getTime();
    // To calculate the no. of days between two dates
    let differenceInDays = Math.floor(differenceInTime / (1000 * 3600 * 24));
    let currentDate = differenceInDays + " days ago"

    if (differenceInDays === 0) {
      return "Today"
    } else if (differenceInDays === 1) {
      return "Yesterday";
    }
    return currentDate;
  }

  inviteUser(){
    this.loader = true
    const selectedUser = this.userList.filter((obj) => {
      const userData = {
        approvalId: obj.approvalId,
        companyId: obj.companyId,
        roleType: obj.role,
        userId: obj.userId
      }
      return obj.selected ? userData : null
    })
    this.authService.approveUserInvitation(selectedUser, this.token).subscribe((resp : any) => {
      this.loader = false
      // reloading the user list to avoid user submitting same user in 2 times
      if (resp.responseCodeJson.code === 200) {
        this.getApprovalList()
      }

      // showing notifiaction from response
      this.notificationService.addNotification(
        resp.responseCodeJson.message,
        'info',
        NotificationEnum.INFO
      );
    })
  }

  checked(data : any){
    this.userList.forEach((obj) => {
      if (obj.id === data.id) {
        obj.selected != obj.selected
        if (obj.selected) {
          this.totalUserSelected += 1
        } else {
          this.totalUserSelected -= 1
        }
      }
    })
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

  skipPage(){
    this.skiploader = true;

      const returnUrl = localStorage.getItem('returnUrl') || '';
      const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
      if(returnUrl == 'campaign.alore.io' || returnUrl == 'blaze.alore.io' || this.returnUrl.includes('localhost')){
        
        this.loginWorkflow.validateUser(
          token,
          returnUrl
        )
      } 
      else{
        this.loginWorkflow.validateUser(
          token,''
        )
      } 

      setTimeout(() => {
        this.skiploader = false;
       }, 5000);
   
 
  }

  getUserRole(roleType: number) {
    switch (roleType) {
      case 1:
        return 'Super Admin'
        break;
      case 2:
        return 'Admin'
        break;
      // case 3:
      //   return 'Manager'
      //   break;
      case 4:
        return 'Editor'
        break;
      case 5:
        return 'Viewer'
        break;

      default:
        return ''
        break;
    }
  }
}
