import { Component, Input, OnInit } from '@angular/core';
import { IToastNotification } from 'src/app/interface/toast-notification';

@Component({
  selector: 'app-toast-notification-item',
  templateUrl: './toast-notification-item.component.html',
  styleUrls: ['./toast-notification-item.component.scss']
})
export class ToastNotificationItemComponent implements OnInit {

  @Input() notification!: IToastNotification;
  display: boolean = true

  constructor() { }

  ngOnInit(): void {
    setTimeout(() => {
      this.display = false
    }, 2000)
  }

}
