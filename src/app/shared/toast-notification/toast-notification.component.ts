import { Component, Input, OnInit } from '@angular/core';
import { NotificationService } from 'src/app/service/notification.service';
// import { ConsoleReporter } from 'jasmine';

@Component({
  selector: 'app-toast-notification',
  templateUrl: './toast-notification.component.html',
  styleUrls: ['./toast-notification.component.scss']
})
export class ToastNotificationComponent implements OnInit {

  expiredNotification : any[] = []
  
  constructor(
    public notificationService : NotificationService
  ) { }

  ngOnInit(): void {
  }
}
