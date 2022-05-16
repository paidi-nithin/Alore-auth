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
    this.tempToken = JSON.parse(localStorage.getItem('usrCompObj') || '{}').token
    this.getGroupList()
  }

  getGroupList() {
    this.authService.getTeamList(this.tempToken).subscribe(
      (resp : any) => {
        this.listLoader = false
        if (resp.responseCodeJson.code === 200) {
          this.userList = resp.list.map((obj : any) => {
            return {
              selected: true,
              approvalId: obj.approvalId,
              role: 4,
              ...obj,
              userName: obj.firstName && obj.lastName ?
                obj.firstName+' '+obj.lastName :
                obj.emailId
              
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
        this.router.navigateByUrl('sign-up-confirmation')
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

  addNewTeam(){
    this.authService.addNewTeam(this.tempToken).subscribe((resp : any) => {
      if (resp.responseCodeJson.code === 200) {
        this.router.navigateByUrl('team-invite')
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
