import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
import { CommonService } from 'src/app/service/common.service';

@Component({
  selector: 'app-accept-invitation',
  templateUrl: './accept-invitation.component.html',
  styleUrls: ['./accept-invitation.component.scss']
})
export class AcceptInvitationComponent implements OnInit {

  constructor(
    private authService : AuthService,
    private route : ActivatedRoute,
    private router : Router,
    private commonService : CommonService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.queryParamMap.get('invited') || ''
    this.authService.acceptInvitation(id).subscribe((resp : any) => {
      this.commonService.openAlert(
        'Info',
        resp.responseCodeJson.message,
        'purple',
        'info'
      )
      this.router.navigateByUrl('sign-up')
    })
  }

}
