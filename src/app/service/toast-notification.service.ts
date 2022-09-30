import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { IToastNotification } from '../model/toast-notification';


@Injectable({
  providedIn: 'root'
})
export class ToastNotificationService {

  toastNotificationList = new BehaviorSubject<IToastNotification[]>([]);

  constructor() { }

  addNotification(title : string, message : string, status : string, timeout ?: number){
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
