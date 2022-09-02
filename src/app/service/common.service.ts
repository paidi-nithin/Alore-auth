import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AlertModalComponent } from '../shared/alert-modal/alert-modal.component';
import { AlertComponent } from '../shared/alert/alert.component';
import { NotificationService } from './notification.service';

@Injectable({
  providedIn: 'root'
})
export class CommonService {

  constructor(
    private dialog : MatDialog,
    private notificationService : NotificationService
  ) { }


  openAlertDialog(
    subHeading: string,
    message: string,
    isMandatory : boolean,
    img: string,
    title?: string,
  ) {
    return this.dialog.open(AlertComponent, {
      data: {
        message: message,
        isMandatory: isMandatory,
        subHeading:subHeading,
        img: img,
        title: title,
      },
      panelClass: 'alert-dialog',
      backdropClass: 'backdrop-background'
    });
  }
}
