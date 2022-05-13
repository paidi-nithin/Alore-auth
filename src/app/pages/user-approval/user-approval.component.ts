import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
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

  token: string = ''
  totalUserSelected: number = 0
  userList: any[] = []
  loader: boolean = false;
  listLoader: boolean = true;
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
    private commonService : CommonService,
    private router: Router,
  ) { }

  ngOnInit(): void {
    const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}')
    if (usrCompObj?.token) {
      this.token = usrCompObj?.token
      this.getApprovalList()
    } else {
      this.commonService.openAlert(
        'info',
        'Please do login before accepting invitation',
        'purple',
        'info'
      )
      this.router.navigate(['']);
    }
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
        this.commonService.openAlert(
          'info',
          resp.responseCodeJson.message,
          'purple',
          'info'
        )
        this.router.navigate(['']);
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
    this.authService.approveUserInvitation(selectedUser, this.token).subscribe((resp : any) => {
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

}
