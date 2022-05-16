import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
import { CommonService } from 'src/app/service/common.service';
import { DEFAULT_PARAM } from 'src/assets/constants';

@Component({
  selector: 'app-team-invite',
  templateUrl: './team-invite.component.html',
  styleUrls: [
    './team-invite.component.scss',
    '../../../assets/style/main-layout.scss',
  ],
})
export class TeamInviteComponent implements OnInit {

  isEmailExist: boolean = false;
  dataLoader: boolean = false;
  queryParams: string = '';
  teammateList: any[] = []
  inviteButton: boolean = true;
  userList: any[] = []

  constructor(
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router,
    private commonService: CommonService
  ) {}

  ngOnInit(): void {
    this.getTeammate()
  }

  invite(): void {
    const payload = this.userList.map((obj) => {
      return {
        emailId: obj?.emailId || obj?.primaryEmail ||  obj,
        firstName: obj?.name?.givenName || obj?.primaryEmail || obj,
        lastName: obj?.name?.familyName || obj?.primaryEmail || obj
      }
    })
    this.authService.sendInvitaionEmail(payload)
    .subscribe((resp) => {
      if (resp.responseCodeJson.code === 200) {
        this.commonService.openAlert(
          'Info',
          'Invitation email has been sended',
          'purple',
          'info'
        );
        this.router.navigateByUrl('dashboard')
      } else {
        this.commonService.openAlert(
          'Info',
          resp.responseCodeJson.message,
          'purple',
          'info'
        );
      }
    });
  }

  getTeammate(){
    this.dataLoader = true
    this.authService.getTeammates().subscribe((resp: any) => {
      this.dataLoader = false
      if (resp?.object?.users?.length >= 1) {
        this.isEmailExist = true
        this.teammateList = resp?.object?.users?.map((item: any) => {
          const newObj = {
            ...item,
            selected: true,
          };
          return newObj;
        });
      } else {}
    });
  }

  inviteButtonValidation(selectedUser : any[]) {
    this.userList = selectedUser
    this.inviteButton = selectedUser.length <= 0
  }
}
