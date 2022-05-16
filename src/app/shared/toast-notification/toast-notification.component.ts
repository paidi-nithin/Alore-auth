import { Component, Input, OnInit } from '@angular/core';
import { NotificationService } from 'src/app/service/notification.service';

@Component({
  selector: 'app-toast-notification',
  templateUrl: './toast-notification.component.html',
  styleUrls: ['./toast-notification.component.scss']
})
export class ToastNotificationComponent implements OnInit {
  
  constructor(
    public notificationService : NotificationService
  ) { }

  ngOnInit(): void {
    this.notificationService.toastNotificationList.subscribe((value) =>{
      setTimeout(() => {
        value.forEach((obj) => {
          this.removeNotification(obj)
        })
      }, 4000)
    })
  }

  removeNotification(notification : any) {
    const tempNotification = this.notificationService.
      toastNotificationList.value.map((obj) => {
        if (obj.id === notification.id) {
          obj.expired = true
        }
        return obj
      })
    this.notificationService.toastNotificationList.next(tempNotification)
  }

}
