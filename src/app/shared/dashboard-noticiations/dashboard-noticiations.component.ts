import { Component, OnInit } from '@angular/core';
import { DashboardLayoutNotificationService } from 'src/app/service/dashboard-layout-notification.service';
import { NotificationService } from 'src/app/service/notification.service';

@Component({
  selector: 'app-dashboard-noticiations',
  templateUrl: './dashboard-noticiations.component.html',
  styleUrls: ['./dashboard-noticiations.component.scss']
})
export class DashboardNoticiationsComponent implements OnInit {

  expiredNotification : any[] = []
  
  constructor(
    public notificationService : DashboardLayoutNotificationService
  ) { }

  ngOnInit(): void {
  }

}
