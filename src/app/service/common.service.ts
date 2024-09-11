import { Injectable, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AlertModalComponent } from '../shared/alert-modal/alert-modal.component';
import { AlertComponent } from '../shared/alert/alert.component';
import { NotificationService } from './notification.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { AuthService } from './auth.service';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CommonService implements OnInit {

  userRole:any = 0

  private userPermissionSubject: BehaviorSubject<number> = new BehaviorSubject<number>(0);
  userPermission$: Observable<number> = this.userPermissionSubject.asObservable();
  private updateTab = new Subject<void>();
  callingUpdatetab$ = this.updateTab.asObservable();

  constructor(
    private dialog : MatDialog,
    private notificationService : NotificationService,
    private httpClient:HttpClient,
    private authservice:AuthService
  ) { }
  ngOnInit(): void {
    
  }

  callTabMethod(activeTab:any) {
    this.updateTab.next(activeTab);
  }







  setUserPermission(permission: number) {
    this.userPermissionSubject.next(permission);
  }

  getUserPermission(): Observable<number> {
    return this.userPermission$;
  }

  


  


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

  getUserProfileImage(){

    // let token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    // console.log('token in getProfileImage: ',token);


    let token = ''
    // const token1 = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    // const verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '')
    // const token2 = btoa(verifyStatus.access_token || '{}');
  
  
    if(JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token){
      token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    }
    else{
      const verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '')
      const token2 = btoa(verifyStatus.access_token || '{}');
      token = token2
    }


    const customHeader = {
        headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token,
    )};

    return this.httpClient.get(`${environment.backendAPiURl}/user/getUserImage`, customHeader )
  }
}
