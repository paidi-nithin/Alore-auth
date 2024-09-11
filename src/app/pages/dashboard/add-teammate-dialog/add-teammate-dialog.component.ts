import { Component, Inject, OnInit } from "@angular/core";
import { FormControl } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { map, Observable, startWith } from "rxjs";
import { SharePermissionEnum, statusMail } from "src/app/model/share-permission-enum";
import { ToastNotificationService } from "src/app/service/toast-notification.service";
import { NotificationEnum } from '../../../model/notification-enum';
import { userInviteService } from 'src/app/service/user-invites.service';
import { IInviteduser,IUserList,IRemoveUserPayload } from '../../../model/invite-user';
import { AuthService } from "src/app/service/auth.service";
import { IUserData } from "src/app/interface/user";
import { NotificationService } from "src/app/service/notification.service";



interface shareModalData {
  baseCampaignId: string;
  campaignId: string;
}

@Component({
  selector: 'app-add-teammate-dialog',
  templateUrl: './add-teammate-dialog.component.html',
  styleUrls: [
    './add-teammate-dialog.component.scss',
    '../../../../assets/style/default-modal-style.scss'
    
  ]
})
export class AddTeammateDialogComponent implements OnInit {
  

  searchUser = new FormControl('');
  filteredUser!: Observable<any[]>;
  userList: any[] = [];
  invitedUserList: any[] = [];
  invitedList: any[] = [];
  deSelectUserList: any[] = [];
  unSelectCampaignId: string = "";
  tempToken !: string;
  roleType: any;
  userId: any;
  selectedData!: IUserData
  shareAccess = [
    {
      label: 'Creater',
      value: 1
    },
    {
      label: 'Admin',
      value: 2
    },
    {
      label: 'User',
      value: 4
    },
    {
      label: 'Guest',
      value: 5
    },
  ]
  roleValue: any;
  mailSelectionVisibility: boolean = false;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: shareModalData,
    public dialogRef: MatDialogRef<AddTeammateDialogComponent>,
    private userService: userInviteService,
    private toastNotification : ToastNotificationService,
    private authService : AuthService,
    private notificationService: NotificationService,
  ) {
  }

  ngOnInit(): void {
    this.tempToken = JSON.parse(localStorage.getItem('usrCompObj') || '{}').token
    this.getUserList();
    this.allInvite()
    // this.getSharedUserList()

    this.searchUser.valueChanges.subscribe((value : string) => {
      const splittedValue = value.split('.')
      if (
        value.includes('@') &&
        splittedValue[0]?.length > 2 &&
        splittedValue[1]?.length >= 2 &&
        splittedValue.length >= 2 &&
        !splittedValue[1].includes(',') &&
        !splittedValue[0].includes(',')
      ) {
        this.mailSelectionVisibility = true
      } else {
        this.mailSelectionVisibility = false
      }
    })
   
  }

  inviteUserByEmail() {

    let email = this.searchUser.value
    let userObj = localStorage.getItem('usrCompObj') ? JSON.parse(localStorage.getItem('usrCompObj') || '') : '';


    this.invitedUserList.push({
      role: SharePermissionEnum.Guest,
      emailId: this.searchUser.value
    })

    
    const payload = [{
    
      emailId: email,
      firstName: '',
      lastName: '',
      role: 4

    }]

    this.authService.sendInvitation(this.tempToken,payload)
      .subscribe((resp: any) => {
        if (resp.responseCodeJson.code === 200) {
          this.allInvite();
        }
      })

    this.searchUser.setValue('');
  }

  // inviteUser(userData : IUserList) {
  //   const isUserAlreadyExist = this.invitedUserList.filter((data : IInviteduser) => {
  //     return data.userId === userData.userId
  //   })

  //   if(!isUserAlreadyExist.length) {
  //     const payload = [{
  //       sharedWithId: userData.userId,
  //       role: SharePermissionEnum.VIEWER
  //     }]
      
  //     this.userService.shareCampaign(payload, this.data.campaignId)
  //     .subscribe((resp : any) => {
  //       if (resp.responseCodeJson.code === 200) {
  //         this.getSharedUserList()
  //       }
  //     })
  //   }
  //   this.searchUser.setValue('')
  // }

  // getSharedUserList() {
  //   this.userService.getSharedUserList(this.data.campaignId).subscribe(
  //     (resp : any) => {
  //       if (resp.responseCodeJson.code === 200) {
  //         resp.list.forEach((obj : IInviteduser) => {
  //           const isUserAlreadyExist = this.invitedUserList.filter((data : IInviteduser) => {
  //             return data.userId === obj.userId
  //           })
  //           if(!isUserAlreadyExist?.length) {
  //             this.invitedUserList.push({
  //               ...obj,
  //               role: obj.role.toString(),
  //               isUserSelected: true
  //             })
  //           }
  //         })
  //       }
  //     }
  //   )
  // }

  getUserList() {
    this.authService.getTeamList(this.tempToken).subscribe(
      (resp : any) => {
        
        if (resp.responseCodeJson.code === 200) {
         
          this.userList = resp.object.users;

        }


        this.filteredUser = this.searchUser.valueChanges.pipe(
          startWith(''),
          map(state => 
            (state ? this.filterUser(state) : this.userList.slice())
          ),
        );

  
      }
    )
  }

  sendInvite(searchUser: any) {
    const specificUser = [
      {
        "emailId": searchUser.primaryEmail,
        "firstName": searchUser.name.givenName,
        "lastName": searchUser.name.familyName,
        "role": 4
      }
    ]
    
    this.authService.sendInvitation(this.tempToken,specificUser).subscribe((res: any) => {
        if(res.responseCodeJson.code == 200){
          this.allInvite();
        }
    })
  }

  changeUserRole(roleId: number) {
   
      this.roleType = roleId,
      this.userId = this.selectedData.userId

      // console.log("userdetails",roleId,this.userId)

    this.authService.updateRole(this.roleType,this.userId).subscribe((resp : any) => {
      if (resp.responseCodeJson.message === 'You are not allowed to update role') {
        this.notificationService.addNotification(
          resp.responseCodeJson.message,
          'info',
          NotificationEnum.INFO
        );
      } else if(resp.responseCodeJson.code == 200){
        this.allInvite()

      }
     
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
 
  // updateUserRole() {
  //   this.roleType = this.roleValue;
  //   console.log(this.roleType)
  //   this.userId = "sdnfdsfksmkfjs";

  //   this.authService.updateRole(this.tempToken, this.userId,this.roleType).subscribe((resp: any) => {

  //   })
  // }
  allInvite(){
    this.authService.getAllInvite(this.tempToken).subscribe((res:any) => {
      if(res.responseCodeJson.code === 200) {
         this.invitedList = res.list
       
      }
    })
  }

  updateUserPermission() {
    const payload : any = this.invitedUserList.map((obj : IInviteduser) => {
      return {
        permissionId: obj.permissionId,
        role: obj.role
      }
    })
    this.authService.updateRole(payload.permissionId, payload.role).subscribe((resp : any) => {
      if (resp.responseCodeJson.code === 200) {
        this.dialogRef.close('success')
        this.toastNotification.addNotification(
          'Success',
          'User access have been updated',
          NotificationEnum.SUCCESS
        )
      }
    })
  }

  getUserLabel(userLabel : string) {
    if(userLabel.trim()) {
      return userLabel.substring(0, 2)
    } else {
      return ''
    }
  }

  isUserExist(userData : IUserList) {
    const checkUser = this.invitedUserList.filter((obj : IInviteduser) => {
      return obj.userId === userData.userId
    })
    if(checkUser.length >= 1) {
      return true
    } else {
      return false
    }
  }

  filterUser(value: string): IUserList[] {
    const filterValue = value.toLowerCase();


    return this.userList.filter(user => {
      return (user.primaryEmail != undefined &&  user.primaryEmail.toLowerCase().includes(filterValue))
   
    }
    );
  }

  selectValue(userData: any){

    let isUserDataPresent: boolean = false;
    this.deSelectUserList.map((obj,index) => {
        if(obj.emailId == userData.emailId){
          this.deSelectUserList.splice(index, 1);
          isUserDataPresent = true;
        }
    })

    if(!isUserDataPresent){
      this.deSelectUserList.push(userData)
    }
  }
   

  //Deselected user
  sendDeselectedUserList(){

      if(this.deSelectUserList.length > 0)
        this.authService.removeTeammates(this.deSelectUserList) .subscribe((resp)=> {});

        this.dialogRef.close('success')
      
  }

  
  getRoleLabel(label: string) {
    switch (label.toString()) {
      case SharePermissionEnum.Creater:
        return 'Creater'
        break;
      case SharePermissionEnum.Admin:
        return 'Admin'
        break;
      case SharePermissionEnum.User:
        return 'User'
        break;
      case SharePermissionEnum.Guest:
      return 'Guest'
      break;

      default:
        return ''
        break;
    }
  }

  
  inviteStatus(status: any) {
    if(status == 1) {
      return 'accepted'
    } else {
      return 'pending'
    }
  }

 
}
