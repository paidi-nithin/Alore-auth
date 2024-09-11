import { Component, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { UserControllerService } from 'src/app/service/user-controller.service';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.scss']
})
export class UserProfileComponent implements OnInit {
  
  breadcrumbData: any[]=[];
  disabledButton: boolean = false;
  tabLayoutActive: number = 0;
  activityList: [] = [];
  lastPasswordChangeDate: string = "";
  activitysubscription:Subscription | undefined
  constructor(
    private userInfoService:UserControllerService
  ) { }

  

  ngOnInit(): void {

    this.activitysubscription = this.userInfoService.recallActivitymethod$.subscribe(() => {
      this.getActivityData();
    });

    

    this.breadcrumbData = [
      {
        name: 'Admin Portal',
        link: '/dashboard',
      },
      {
        name: 'User Name',
        link: '/userProfile'
      },
    ];
    this.getActivityData();
  }

  ngOnDestroy() {
    this.activitysubscription?.unsubscribe();
  }


  getActivityData() {
    
    this.userInfoService.getUserActivity().subscribe(
      (resp: any) => {
       
        if (resp.responseCodeJson.code === 200) {
          this.activityList = resp.list;

          resp.list.every((element: any) => {
              if(element.activityType == 2 || element.activityType == 3){
                this.lastPasswordChangeDate = element.activityDate;
                return false;
              }
              return true;
          });  
          // this.isActivityLoaded = true;
        }    
      }
    )
  }


  
  onTabLayoutClick(index: number): void {
    this.tabLayoutActive = index;
  }

  

 

}
