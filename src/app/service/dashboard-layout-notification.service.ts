import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { IToastNotification } from '../interface/toast-notification';
import { IDashBoardNotification } from '../interface/dashboard-noticication';

@Injectable({
  providedIn: 'root'
})
export class DashboardLayoutNotificationService {

 
  toastNotificationList = new BehaviorSubject<IDashBoardNotification[]>([]);

  constructor() { }

  addNotification(title : string, message : string, status : string, timeout ?: number){
    // console.log(message,title)
    const currentNotification = this.toastNotificationList.value
    const messageData:IDashBoardNotification = {
      expired : false,
      message : message,
      status : status,
      title: title,
      id : Math.floor((Math.random() * 1000) + 1),
    }

   

    this.toastNotificationList.next([messageData, ...currentNotification]);
    setTimeout(() => {
      this.toastNotificationList.next([]);
    }, timeout || 4000);
    
  }
}
