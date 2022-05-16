import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  toastNotificationList = new BehaviorSubject<any[]>([]);
  
  constructor() { }

  addNotification(message : string, status : string, img : string){
    const currentNotification = this.toastNotificationList.value
    const messageData = {
      expired : false,
      message : message,
      status : status,
      id : Math.floor((Math.random() * 1000) + 1),
      img : img
    }
    this.toastNotificationList.next([messageData, ...currentNotification])
  }
}
