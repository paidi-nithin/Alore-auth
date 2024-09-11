import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationEnum } from 'src/app/interface/enum/notification-enum';
import { AuthService } from 'src/app/service/auth.service';
import { DashboardLayoutNotificationService } from 'src/app/service/dashboard-layout-notification.service';
import { NotificationService } from 'src/app/service/notification.service';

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
    private notificationService : DashboardLayoutNotificationService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.queryParamMap.get('invited') || ''
    this.authService.acceptInvitation(id).subscribe((resp : any) => {
      this.notificationService.addNotification(
        resp.responseCodeJson.message,
        'info',
        NotificationEnum.INFO
      );
      this.router.navigateByUrl('')
    })
  }

}
