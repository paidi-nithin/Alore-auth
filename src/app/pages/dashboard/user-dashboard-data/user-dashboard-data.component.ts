import { Component, OnInit } from '@angular/core';
import { NotificationEnum } from 'src/app/interface/enum/notification-enum';
import { IUserData } from 'src/app/interface/user';
import { UserControllerService } from 'src/app/service/user-controller.service';
import { NotificationService } from '../../../service/notification.service';

@Component({
  selector: 'app-user-dashboard-data',
  templateUrl: './user-dashboard-data.component.html',
  styleUrls: ['./user-dashboard-data.component.scss']
})
export class UserDashboardDataComponent implements OnInit {

  userData: IUserData[] = [];
  selectedData!: IUserData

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
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {
    if (localStorage.getItem('usrCompObj')) {
      this.getData()
    }
  }

  getData() {
    this.userService.getUserData().subscribe((resp: any) => {
      if (resp.responseCodeJson.code === 200) {
        this.userData = resp.list
      }
    })
  }

  getTime(date : string){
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

  get getUserEmail() : string {
    const usrCompObj =  JSON.parse(localStorage.getItem('usrCompObj') || '{}')
    return usrCompObj?.email?.toLowerCase() || ''
  }
}
