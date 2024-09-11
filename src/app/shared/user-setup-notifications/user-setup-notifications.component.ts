import { Component, OnInit } from '@angular/core';
import { UserSetupNotificationService } from 'src/app/service/user-setup-notification.service';

@Component({
  selector: 'app-user-setup-notifications',
  templateUrl: './user-setup-notifications.component.html',
  styleUrls: ['./user-setup-notifications.component.scss']
})
export class UserSetupNotificationsComponent implements OnInit {

  constructor(
    public notificationService : UserSetupNotificationService
  ) { }

  ngOnInit(): void {
  }

}
