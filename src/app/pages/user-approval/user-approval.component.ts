import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/service/auth.service';
import { CommonService } from 'src/app/service/common.service';

@Component({
  selector: 'app-user-approval',
  templateUrl: './user-approval.component.html',
  styleUrls: [
    './user-approval.component.scss',
    '../../../assets/style/main-layout.scss'
  ]
})
export class UserApprovalComponent implements OnInit {

  totalUserSelected: number = 0
  userList: any[] = []
  loader: boolean = false;
  roles: any[] = [
    {
      label : 'Creator',
      id : 1
    },
    {
      label : 'Owner',
      id : 2
    },
    {
      label : 'Editor',
      id : 3
    },
    {
      label : 'Viewer',
      id : 4
    },
    {
      label : 'Guest',
      id : 5
    },
  ]

  constructor(
    private authService : AuthService,
    private commonService : CommonService
  ) { }

  ngOnInit(): void {
    this.getApprovalList()
  }

  getApprovalList() {
    this.authService.getApprovalList().subscribe((resp : any) => {
      if (resp.responseCodeJson.code === 200) {
        this.userList = resp.list.map((obj : any) => {
          return {
            selected: true,
            approvalId: obj.approvalId,
            role: 4,
            ...obj.users,
            firstName: obj.users.firstName || 'dummy',
            lastName: obj.users.lastName || 'data'
          }
        })
        this.totalUserSelected = this.userList.length
      }
    })
  }

  inviteUser(){
    this.loader = true
    const selectedUser = this.userList.filter((obj) => {
      const userData = {
        approvalId: obj.approvalId,
        companyId: obj.companyId,
        ownerId: "string",
        userId: "string"
      }
      return obj.selected ? userData : null
    })
    this.authService.approveUserInvitation(selectedUser).subscribe((resp : any) => {
      this.loader = false
      this.commonService.openAlert(
        resp.responseCodeJson.code === 200 ? 'Success' : 'info',
        resp.responseCodeJson.message,
        resp.responseCodeJson.code === 200 ? 'green' : 'purple',
        'check_circle'
      )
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
    const firstName = splittedName[0].toUpperCase()
    const lastName = splittedName[1].toUpperCase()
    if (firstName && lastName) {
      return firstName[0]+lastName[0]
    } else {
      return ''
    }
  }

}
