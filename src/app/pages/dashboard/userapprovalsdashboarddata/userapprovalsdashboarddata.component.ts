import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NotificationEnum } from 'src/app/model/notification-enum';
import { AuthService } from 'src/app/service/auth.service';
import { DashboardLayoutNotificationService } from 'src/app/service/dashboard-layout-notification.service';
import { UserControllerService } from 'src/app/service/user-controller.service';

@Component({
  selector: 'app-userapprovalsdashboarddata',
  templateUrl: './userapprovalsdashboarddata.component.html',
  styleUrls: ['../../billing-subsciption-info/billing-subsciption-info.component.scss', './userapprovalsdashboarddata.component.scss']
})
export class UserapprovalsdashboarddataComponent implements OnInit {
  loader: boolean = false;
  listLoader: boolean = false;
  userList: any[] = [];
  token: string = '';
  isAllSelected: boolean = false;
  isAnyUserSelected: boolean = false;
  isMultipleUsersSelected: boolean = false;
  showEmpty:any=false;

  constructor(
    private userService: UserControllerService,
    private authService: AuthService,
    private router: Router,
    private notificationService: DashboardLayoutNotificationService
  ) {}

  ngOnInit(): void {
    const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}');
    this.token = usrCompObj?.token;
    this.getApprovalList();
  }

  getApprovalList() {
    this.listLoader = true;
    this.authService.getApprovalList(this.token).subscribe((resp: any) => {
      this.listLoader = false;
      if (resp.responseCodeJson.code === 200 && resp.list.length > 0) {
        this.showEmpty = false;

        this.userList = resp.list.map((obj: any) => ({
          selected: false,
          approvalId: obj.approvalId,
          role: 4, // Default role for now, can be dynamic
          ...obj.users,
          userName: obj.users.firstName && obj.users.lastName ? obj.users.firstName + ' ' + obj.users.lastName : obj.users.emailId
        }));
      } else{
        this.showEmpty = true;
      }
    });
  }

  get breadcrumbData() {
    return [
      {
        name: 'Admin Portal',
        link: '/dashboard',
      },
      {
        name: 'User Approvals',
        link: '/dashboard/user-approvals'
      },
    ];
  }

  toggleSelectAll() {
    this.userList.forEach(user => user.selected = this.isAllSelected);
    this.updateSelectionState();
  }

  // Method to handle selection of individual users
  onUserSelect(user: any) {
    this.isAllSelected = this.userList.every(user => user.selected);
    this.updateSelectionState();
  }

  updateSelectionState() {
    const selectedUsers = this.userList.filter(user => user.selected);
    this.isAnyUserSelected = selectedUsers.length > 0;
    this.isMultipleUsersSelected = selectedUsers.length > 1;
  }

  // Approve selected users
  approveRequest(eachuser: any) {
    const payload = [{
      approvalId: eachuser.approvalId,
      userId: eachuser.userId,
      companyId: eachuser.companyId,
      roleType: eachuser.role
    }];
    this.sendTheInvitationList(payload);
  }

  approveAllSelected() {
    const selectedUsers = this.userList.filter(user => user.selected);
    if (selectedUsers.length > 0) {
      const payload = selectedUsers.map(user => ({
        approvalId: user.approvalId,
        userId: user.userId,
        companyId: user.companyId,
        roleType: user.role
      }));
      this.isMultipleUsersSelected = false
      this.sendTheInvitationList(payload);
    }
  }

  rejectRequest(eachuser: any) {
    // Reject individual logic here
    const payload = [
      eachuser.userId

    ]
    this.sendTheRejectList(payload)
  }

  rejectAllSelected() {
    const selectedUsers = this.userList.filter(user => user.selected);
    if (selectedUsers.length > 0) {
      // Perform rejection for all selected users here
    }
  }

  // This function is used to send the approved or rejected users to the backend
  sendTheInvitationList(payload: any) {
    this.authService.approveUserInvitation(payload, this.token).subscribe((resp:any) => {
      if (resp.responseCodeJson.code === 200) {
        this.notificationService.addNotification(
          'Request Approved',
          '',
          NotificationEnum.INFO
        );
        this.getApprovalList()
      }
    
    });
  }

  sendTheRejectList(payload: any) {
    this.authService.rejectUserInvitation(payload, this.token).subscribe((resp:any) => {
      if (resp.responseCodeJson.code === 200) {
        this.notificationService.addNotification(
          'Request Rejected',
          '',
          NotificationEnum.INFO
        );
        this.getApprovalList()
      }
    
    });
  }

  getRole(roleType: number) {
    switch (roleType) {
      case 1: return 'Super Admin';
      case 2: return 'Admin';
      case 4: return 'Editor';
      case 5: return 'Viewer';
      default: return '';
    }
  }
}
