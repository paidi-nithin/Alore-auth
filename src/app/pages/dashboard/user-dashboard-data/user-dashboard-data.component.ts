import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { NotificationEnum } from 'src/app/interface/enum/notification-enum';
import { IUserData } from 'src/app/interface/user';
import { CommonService } from 'src/app/service/common.service';
import { LayoutService } from 'src/app/service/layout.service';
import { UserControllerService } from 'src/app/service/user-controller.service';
import { NotificationService } from '../../../service/notification.service';
import { UserDashboardFormComponent } from './user-dashboard-form/user-dashboard-form.component';
import { AuthService } from '../../../service/auth.service';
import { UserDashboardDeleteFormComponent } from './user-dashboard-delete-form/user-dashboard-delete-form.component';
import '../../billing-subsciption-info/billing-subsciption-info.component.scss'
import { FormControl, FormGroup } from '@angular/forms';
import { UserInfoService } from 'src/app/service/userInfo.service';

@Component({
  selector: 'app-user-dashboard-data',
  templateUrl: './user-dashboard-data.component.html',
  styleUrls: ['../../billing-subsciption-info/billing-subsciption-info.component.scss', './user-dashboard-data.component.scss']
})
export class UserDashboardDataComponent implements OnInit {

  userData: IUserData[] = [];
  selectedData!: IUserData;
  userPermission: number = 0;
  userId: any;
  loader: any = false;
  selectedStatus: any = 'Active'
  SelectedRole: any
  statusOptions = [
    { StatusText: 'Active' },
    { StatusText: 'Deactivated' },
    { StatusText: 'Invited' }
  ];
  


  editData = [
    {
      title: "Update"
    },
    {
      title: "Delete"
    }
  ]

  constructor(
    private userService: UserControllerService,
    private notificationService: NotificationService,
    private commonService: CommonService,
    private authService: AuthService,
    private dialog: MatDialog,
    private userinfoservice: UserInfoService

  ) {

  }

  ngOnInit(): void {


    if (localStorage.getItem('usrCompObj')) {
      this.getData()
      this.getUserProfile();
      this.userId = JSON.parse(localStorage.getItem('usrCompObj') || '').userid || ''
    }
  }


  getUserProfile() {
    let token = JSON.parse(localStorage.getItem('usrCompObj') || '').token || ''
    this.authService.getUserRole(token).subscribe((resp: any) => {
      if (resp.responseCodeJson.code == 200) {
        this.userPermission = resp.object;
        const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}')
        localStorage.setItem('usrCompObj', JSON.stringify({
          ...usrCompObj,
          role: this.userPermission
        }));
        this.commonService.setUserPermission(this.userPermission);
      }
    })
  }

  getData() {
    this.loader = true;
    this.userService.getUserData().subscribe((resp: any) => {
      this.loader = false
      if (resp.responseCodeJson.code === 200) {
        this.userData = resp.list.map((user: any) => {
          return { ...user, isMenuOpen: false }; // Add the isMenuOpen property
        });

        localStorage.setItem('TeamList', JSON.stringify(this.userData))
      }
    })
  }
  getTime(date: string): string {
    if (date) {
      const datePast: Date = new Date(date);
      const dateNow: Date = new Date();
  
      const milliseconds: number = dateNow.getTime() - datePast.getTime();
      const seconds: number = Math.floor(milliseconds / 1000);
      const minutes: number = Math.floor(seconds / 60);
      const hours: number = Math.floor(minutes / 60);
      const days: number = Math.floor(hours / 24);
      const months: number = Math.floor(days / 30);
      const years: number = Math.floor(months / 12);
  
      let output: string = '';
  
      if (years >= 1) {
        output += `${years} Year${years > 1 ? 's' : ''} `;
      }
      if (months % 12 >= 1) {
        output += `${months % 12} Month${months % 12 > 1 ? 's' : ''} `;
      }
      if (days % 30 >= 1) {
        output += `${days % 30} Day${days % 30 > 1 ? 's' : ''} `;
      }
  
      if (output === '') {
        if (hours >= 1) {
          output += `${hours} Hour${hours > 1 ? 's' : ''} `;
        } else if (minutes >= 1) {
          output += `${minutes} Minute${minutes > 1 ? 's' : ''} `;
        } else if (seconds < 60) {
          output = 'few seconds ago';
        } else {
          output += `${seconds} Second${seconds > 1 ? 's' : ''} `;
        }
      } else {
        output += '';
      }
  
      if (output !== 'few seconds ago') {
        output += 'ago';
      }
  
      return output;
    } else {
      return `-`;
    }
  }
  




  changeUserRole(roleId: number, userId: any) {
    
    const payload = {
      // companyId: this.selectedData.companyId,

      userId: userId,
      roleType: roleId
    }
    if (this.userPermission == 1 || this.userPermission == 2){
       this.userService.updateUserRole(payload).subscribe((resp: any) => {
      if (resp.responseCodeJson.message === 'You are not allowed to update role') {
        this.notificationService.addNotification(
          resp.responseCodeJson.message,
          'info',
          NotificationEnum.INFO
        );
      }
      this.getData()
    })
      
    }

   
  }

  openProfileForm(user: any) {

    if (this.userPermission == 1 || this.userPermission == 2) {
      const dialog = this.dialog.open(UserDashboardFormComponent, {
        data: user

      })
      dialog.afterClosed().subscribe((res) => {
        if (res) {
          this.getData()


        }

      })

    }

  }


  deleteProfile(user: any) {

    if (this.userPermission == 1) {
      const dialog = this.dialog.open(UserDashboardDeleteFormComponent, {
        data: user
     
      });
      dialog.afterClosed().subscribe((resp) => {
        if (resp) {
          this.getData()


        }

      })

    }





    // const alert = this.commonService.openAlertDialog(
    //   'Hold on',
    //   'Are you sure want to delete this profile ?',
    //   true,
    //   'number_Mail_Icon',
    //   'Delete Profile'
    // );
    // alert.afterClosed().subscribe((result) => {
    //   if (result) {
    //     // delete action here
    //     
    //   }
    // });
  }


  getRole(roleType: number) {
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

  getStatus(type: any, inviteStatus: any, role: any) {
    
    if (inviteStatus == 1) { // accepted the invitation
      switch (type) {
        case 1:
          return 'Active';
        case 2:
          return 'Deactivated';
        default:
          return '';
      }
    } else if (inviteStatus == 2) { // pending
      
      return 'Invited';
    } else if (inviteStatus == 0) {
      switch (type) {
        case 1:
          return 'Active';
        case 2:
          return 'Deactivated';
        default:
          return '';
      }
    }
    return '';
  }
  
  
  getdisableStatus(userPermission: any) {
    if (userPermission == 1 || userPermission == 2) {
      return false

    }
    return true

  }

  get getUserEmail(): string {
    const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}')
    return usrCompObj?.email?.toLowerCase() || ''
  }

  getStatusClass(Status: any, inviteStatus: any): string {

    if (inviteStatus == 1) { // accepted the invitation
      switch (Status) {
        case 1:
          return 'active-status'
          break;
        case 2:
          return 'deactivated-status'
          break;

        default:
          return ''
          break;
      }

    } else if (inviteStatus == 2) {
      return 'invited-status'

    }
    else if (inviteStatus == 0) {
      switch (Status) {
        case 1:
          return 'active-status'
          break;
        case 2:
          return 'deactivated-status'
          break;

        default:
          return ''
          break;
      }

    }
    return 'active-status'





  }

  onSelectionChange(event: any, eachuser: any): void {
    let type = 0;
    switch (event.value) {
      case 'Active':
        type = 1
        break;
      case 'Deactivated':
        type = 2
        break;

    }
    this.updateStatus(type, eachuser.userId)

  }
  updateStatus(type: any, userId: any) {
    this.userinfoservice.updateStatus(userId, type).subscribe((res: any) => {
      if (res.code == 200) {
        this.getData()
      }
    })

  }


  toggleMenu(user: any, isOpen: boolean): void {
    for (let each of this.userData) {
      if (each.userId == user.userId) {
        each.isMenuOpen = isOpen
      }
    }

  }
  sendEmailVerification(eachuser: any) {
    const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}')
    let payload =
      [
        {
          emailId: eachuser.emailId,
          firstName: eachuser.firstName,
          lastName: eachuser.lastName,
          role: eachuser.role
        }
      ]

    this.authService.sendInvitation(usrCompObj.token, payload).subscribe((resp:any) => {
      if(resp.responseCodeJson.code ==200){
        this.notificationService.addNotification(
          'Invitation sent',
          'Success',
          NotificationEnum.SUCCESS
        );


      }
    })
  }
}
