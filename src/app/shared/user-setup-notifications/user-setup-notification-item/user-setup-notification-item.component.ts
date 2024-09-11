import { Component, Input, OnInit } from '@angular/core';
import { IDashBoardNotification } from 'src/app/interface/dashboard-noticication';

@Component({
  selector: 'app-user-setup-notification-item',
  templateUrl: './user-setup-notification-item.component.html',
  styleUrls: ['./user-setup-notification-item.component.scss']
})
export class UserSetupNotificationItemComponent implements OnInit {

  
  @Input() notification!: IDashBoardNotification;
  display: boolean = true

  constructor() { }

  ngOnInit(): void {

    if (this.notification.status === 'danger' || this.notification.status === 'warning') {
      setTimeout(() => {
        this.display = false
      }, 6000)
    }

    else if (this.notification.status === 'info') {
      setTimeout(() => {
        this.display = false
      }, 3000)
    }

    else {
      setTimeout(() => {
        this.display = false
      }, 2000)
     }
  }

}
