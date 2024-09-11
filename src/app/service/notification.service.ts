import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { IToastNotification } from '../interface/toast-notification';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  toastNotificationList = new BehaviorSubject<any[]>([]);
  
  constructor() { }

  addNotification(message : string,title : string, status : string){
    const currentNotification = this.toastNotificationList.value
    const messageData:IToastNotification = {
      expired : false,
      message : message,
      status : status,
      title: title,
      id : Math.floor((Math.random() * 1000) + 1),
    }
    this.toastNotificationList.next([messageData, ...currentNotification])
  }

 
}
