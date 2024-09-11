import { Component, Input, OnInit } from '@angular/core';
import { IDashBoardNotification } from 'src/app/interface/dashboard-noticication';
import { IToastNotification } from 'src/app/interface/toast-notification';

@Component({
  selector: 'app-dashboard-noticication-item',
  templateUrl: './dashboard-noticication-item.component.html',
  styleUrls: ['./dashboard-noticication-item.component.scss']
})
export class DashboardNoticicationItemComponent implements OnInit {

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
