import { Component, Input, OnInit } from '@angular/core';
import { NotificationService } from 'src/app/service/notification.service';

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
    this.notificationService.toastNotificationList.subscribe((value) =>{
      setTimeout(() => {
        value.forEach((obj) => {
          if (this.checkNotificationStatus(obj.id)) {
            this.expiredNotification.push(obj)
          }
        })
      }, 4000)
    })
  }

  checkNotificationStatus(id : number) {
    const expiredNotifObj = this.expiredNotification.filter((obj) => {
      return obj.id === id
    })
    return expiredNotifObj?.length >= 1 ? false : true
  }

}
