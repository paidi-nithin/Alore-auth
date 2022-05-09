import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AlertModalComponent } from '../shared/alert-modal/alert-modal.component';

@Injectable({
  providedIn: 'root'
})
export class CommonService {

  constructor(
    private dialog : MatDialog
  ) { }


  openAlert(
    title : string,
    message : string,
    color : string,
    icon : string
  ){
    const modal = this.dialog.open(
      AlertModalComponent, {
        data: {
          message: message,
          title: title,
          icon: icon,
          color: color,
        },
        panelClass: 'alert-dialog',
        backdropClass: 'backdrop-background'
      }
    )
    return modal
  }
}
