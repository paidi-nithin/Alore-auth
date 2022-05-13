import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
import { CommonService } from 'src/app/service/common.service';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';

@Component({
  selector: 'app-request-approval',
  templateUrl: './request-approval.component.html',
  styleUrls: [
    './request-approval.component.scss',
    '../../../assets/style/main-layout.scss'
  ]
})
export class RequestApprovalComponent implements OnInit {

  listLoader: boolean = false
  userList: any[] = []
  selectedTeam: any
  tempToken!: string
  constructor(
    private authService : AuthService,
    private commonService : CommonService,
    private router: Router,
    private loginWorkflow: LoginWorkflowService
  ) { }

  ngOnInit(): void {
    this.tempToken = this.loginWorkflow.tempToken.value
    if (!this.tempToken) {
      this.router.navigate([''])
    } else {
      this.getGroupList()
    }
  }

  getGroupList() {
    this.authService.getApprovalList(this.tempToken).subscribe(
      (resp : any) => {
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
        } else {
          this.commonService.openAlert(
            'info',
            resp.responseCodeJson.message,
            'purple',
            'info'
          )
          this.router.navigate(['']);
        }
      },
      (error) => {
        this.commonService.openAlert(
          'info',
          'invalid user token',
          'purple',
          'info'
        )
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
        this.router.navigateByUrl('forgetPassword/success')
      } else {
        this.commonService.openAlert(
          'Info',
          resp.responseCodeJson.message,
          'purple',
          'info'
        );
      }
    })
  }

}
