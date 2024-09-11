import { Component, OnInit } from '@angular/core';
import { IApprovalData } from 'src/app/interface/user';
import { AuthService } from 'src/app/service/auth.service';
import { UserControllerService } from 'src/app/service/user-controller.service';

@Component({
  selector: 'app-approval-dashboard-data',
  templateUrl: './approval-dashboard-data.component.html',
  styleUrls: ['./approval-dashboard-data.component.scss']
})
export class ApprovalDashboardDataComponent implements OnInit {

  disabledButton: boolean = false;
  neutral: boolean = false;
  userData: IApprovalData[] = []
  token !: string;
  currentRole : number = 3;

  constructor(
    private userService: UserControllerService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.getData()
  }

  getData() {
    this.userService.getApprovalList().subscribe((resp: any) => {
      if (resp.responseCodeJson.code === 200) {
        this.userData = resp.list
        // console.log(this.userData)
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

  approveRequest(obj: any, index: number) {

    let selectedUser = []
    this.userData.splice(index,1)
    const userData = {
      approvalId: obj.approvalId,
      companyId: '',
      roleType: this.currentRole,
      userId: obj.users.userId
    }
   

    selectedUser.push(userData)

    this.token = JSON.parse(localStorage.getItem('usrCompObj') || '').token || ''
    // console.log(this.token);
    this.authService.approveUserInvitation(selectedUser, this.token).subscribe((resp: any) => {
      if(resp.responseCodeJson.code == 200){
        this.getData()
      }
    })
  }

  rejectRequest(userId: string, index: number) {
    this.userData.splice(index,1)
    this.userService.rejectUser(userId).subscribe((resp:any) =>{
      if(resp.responseCodeJson.code == 200){
        this.getData()
      }

    });
  }
}
