import { Component, Inject, OnInit } from "@angular/core";
import { FormControl } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { map, Observable, startWith } from "rxjs";
import { SharePermissionEnum } from "src/app/model/share-permission-enum";
import { ToastNotificationService } from "src/app/service/toast-notification.service";
import { NotificationEnum } from '../../../model/notification-enum';
import { userInviteService } from 'src/app/service/user-invites.service';
import { IInviteduser,IUserList,IRemoveUserPayload } from '../../../model/invite-user';
import { AuthService } from "src/app/service/auth.service";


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
  filteredUser!: Observable<IUserList[]>;
  userList: IUserList[] = [];
  invitedUserList: IInviteduser[] = [];
  deSelectUserList: any[] = [];
  unSelectCampaignId: string = "";
  tempToken !: string
  shareAccess = [
    {
      label: 'Owner',
      value: 1
    },
    {
      label: 'Editor',
      value: 2
    },
    {
      label: 'Viewer',
      value: 3
    },
  ]
  mailSelectionVisibility: boolean = false

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: shareModalData,
    public dialogRef: MatDialogRef<AddTeammateDialogComponent>,
    private userService: userInviteService,
    private toastNotification : ToastNotificationService,
    private authService : AuthService
  ) {
  }

  ngOnInit(): void {
    this.tempToken = JSON.parse(localStorage.getItem('usrCompObj') || '{}').token
    this.getUserList()
    // this.getSharedUserList()

    this.searchUser.valueChanges.subscribe((value : string) => {
      const splittedValue = value.split('.')
      if (
        value.includes('@') &&
        splittedValue[0]?.length > 2 &&
        splittedValue[1]?.length > 2 &&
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

  }

  inviteUser(userData : IUserList) {
    const isUserAlreadyExist = this.invitedUserList.filter((data : IInviteduser) => {
      return data.userId === userData.userId
    })

    if(!isUserAlreadyExist.length) {
      const payload = [{
        sharedWithId: userData.userId,
        role: SharePermissionEnum.VIEWER
      }]
      
      this.userService.shareCampaign(payload, this.data.campaignId)
      .subscribe((resp : any) => {
        if (resp.responseCodeJson.code === 200) {
          this.getSharedUserList()
        }
      })
    }
    this.searchUser.setValue('')
  }

  getSharedUserList() {
    this.userService.getSharedUserList(this.data.campaignId).subscribe(
      (resp : any) => {
        if (resp.responseCodeJson.code === 200) {
          resp.list.forEach((obj : IInviteduser) => {
            const isUserAlreadyExist = this.invitedUserList.filter((data : IInviteduser) => {
              return data.userId === obj.userId
            })
            if(!isUserAlreadyExist?.length) {
              this.invitedUserList.push({
                ...obj,
                role: obj.role.toString(),
                isUserSelected: true
              })
            }
          })
        }
      }
    )
  }

  getUserList() {
    this.authService.getTeamList(this.tempToken).subscribe(
      (resp : any) => {
        console.log(resp)
        if (resp.responseCodeJson.code === 200) {
          this.userList = resp.list
        }
        // this.filteredUser = this.searchUser.valueChanges.pipe(
        //   startWith(''),
        //   map(state => 
        //     (state ? this.filterUser(state) : this.userList.slice())
        //   ),
        // );
      }
    )
  }

  sendInvite(i: any) {
    const specificUser = [
      {
        "emailId": this.userList[i].emailId,
        "firstName": this.userList[i].firstName,
        "lastName": this.userList[i].lastName,
        "role": this.userList[i].lastName
      }
    ]

    console.log(specificUser)

    // this.authService.sendInvitation(data).subscribe((res) => {
    //   console.log(res)
    // })
  }

  updateUserPermission() {
    const payload : any = this.invitedUserList.map((obj : IInviteduser) => {
      return {
        permissionId: obj.permissionId,
        role: obj.role
      }
    })
    this.userService.updateUserPermission(payload).subscribe((resp : any) => {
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

    return this.userList.filter(user => 
      user.userEmailId.toLowerCase().includes(filterValue)
    );
  }

  selectValue(userData: any){

    this.unSelectCampaignId = userData.campaignId;

    if(userData.isUserSelected){
      this.deSelectUserList.push(userData.userId);
    }

    else{
        this.deSelectUserList = this.deSelectUserList.filter((user) => {
        return user.userId != userData.userId
      })
    }

  }

  sendDeselectedUserList(){

      if(this.deSelectUserList.length > 0)
        this.userService.removeUser(this.deSelectUserList, this.unSelectCampaignId ).subscribe((resp)=> {});
      
  }

  
  getRoleLabel(label: string) {
    switch (label.toString()) {
      case SharePermissionEnum.OWNER:
        return 'Owner'
        break;
      case SharePermissionEnum.EDITOR:
        return 'Editor'
        break;
      case SharePermissionEnum.VIEWER:
        return 'Viewer'
        break;

      default:
        return ''
        break;
    }
  }
}
