import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LayoutService {
  sidebar = new BehaviorSubject<Boolean>(true);
  notificatioNTrigger = new BehaviorSubject<boolean>(true);
  databaseBadge = new BehaviorSubject<number>(0);
  templateList = new BehaviorSubject<any[]>([]);
  tickCampaignDetail = new BehaviorSubject<boolean>(true);
  sidebarStatusUpdate = new BehaviorSubject<boolean>(true);
  sidebarstatusdata$: Observable<any> = this.sidebarStatusUpdate.asObservable();

  constructor(
    private dialog: MatDialog,
    public router: Router
  ) { }

  updateSidebarStatus(sidebarStatus : boolean) {
    localStorage.setItem('sidebar', JSON.stringify(sidebarStatus));
    this.sidebarStatusUpdate.next(sidebarStatus);
  }

  get getSidebarStatus() : boolean {
    if (localStorage.getItem('sidebar')) {
      return  JSON.parse(localStorage.getItem('sidebar') || '{}')
    } else {
      return false
    }
  }

  doLogout(redirectToHome : boolean = false) {
    // dont remove this code, its disabled temporaly
    // const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '');
    // let usrList = JSON.parse(localStorage.getItem('usrList') || '');
    // usrList = usrList.filter((data:any) =>
    //   data.userid !== usrCompObj.userid
    // )
    // localStorage.setItem('usrList',  JSON.stringify(usrList));
    // if(usrList.length >= 1){
    //   this.changeUser(usrList[0])
    //   if (redirectToHome) {
    //     this.router.navigate([''])
    //   }
    // } else {
    //   localStorage.clear();
    //   this.router.navigate([''])
    // }
    if (window && (window as any).fcWidget) {
      console.log("fcwidget is cleared");
      (window as any).fcWidget.user.clear();
    }
    localStorage.clear();
    this.router.navigateByUrl('login')
  }

  

  uppercaseFirstLetter(str:string) {
    var firstLetter = str.substr(0, 1);
    return firstLetter.toUpperCase() + str.substr(1);
  }

  get usrCompObj() : any {
    return  JSON.parse(localStorage.getItem('usrCompObj') || '{}')
  }
}
