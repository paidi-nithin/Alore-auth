import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { IUserData } from 'src/app/interface/user';
import { NotificationEnum } from 'src/app/model/notification-enum';
import { CommonService } from 'src/app/service/common.service';
import { NotificationService } from 'src/app/service/notification.service';
import { UserControllerService } from 'src/app/service/user-controller.service';
import { UserDashboardFormComponent } from '../user-dashboard-data/user-dashboard-form/user-dashboard-form.component';

@Component({
  selector: 'app-invites-dashboard-data',
  templateUrl: './invites-dashboard-data.component.html',
  styleUrls: ['./invites-dashboard-data.component.scss']
})
export class InvitesDashboardDataComponent implements OnInit {
  [x: string]: any;

  disabledButton: boolean = false;
  neutral: boolean = false;
  userData: any;

  userDataSize: number = 0;
  isUserDataLoaded: boolean = false;
  selectedData!: IUserData

  constructor(
    private userService: UserControllerService,
    private notificationService: NotificationService,
    private dialog: MatDialog,
    private commonService: CommonService,
  ) { }

  ngOnInit(): void {
    this.getData()
  }

  getData() {
    this.userService.getAllInvite().subscribe((resp : any) => {
      if (resp.responseCodeJson.code === 200) {
        this.userData = resp.list;
        this.userDataSize = resp.list.length;
        this.isUserDataLoaded = true;
      }
    })
  }

  getTime(date : Date){
    if (date) {
      const date_past : any = new Date(date);
      const date_now : any = new Date();

      const seconds = Math.floor((date_now - (date_past))/1000);
      const minutes = Math.floor(seconds/60);
      const hours = Math.floor(minutes/60);
      const days = Math.floor(hours/24);
      
      if (days >= 1) {
        return `${days.toString()} Days`
      } else if(hours >= 1) {
        return `${hours.toString()} Hours`
      } else if(minutes >= 1) {
        return `${minutes.toString()} Minutes`
      } else {
        return `${seconds.toString()} Seconds`
      }
    } else {
      return `0 Seconds`
    }
  }

  changeUserRole(roleId: number) {
    const payload = {
      companyId: this.selectedData.companyId,
      roleType: roleId,
      userId: this.selectedData.userId
    }
    this.userService.updateUserRole(payload).subscribe((resp : any) => {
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
        return 'User'
        break;
      case 5:
        return 'Guest'
        break;

      default:
        return ''
        break;
    }
  }

  openProfileForm() {
    const dialog = this.dialog.open(UserDashboardFormComponent, {
      
    })
  }
  deleteProfile() {
    const alert = this.commonService.openAlertDialog(
      'Hold on',
      'Are you sure want to delete this profile ?',
      true,
      'number_Mail_Icon',
      'Delete Profile'
    );
    alert.afterClosed().subscribe((result) => {
      if (result) {
        // delete action here
      }
    });
  }
  
  get getUserEmail() : string {
    const usrCompObj =  JSON.parse(localStorage.getItem('usrCompObj') || '{}')
    return usrCompObj?.email?.toLowerCase() || ''
  }

}
