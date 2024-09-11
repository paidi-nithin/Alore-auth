import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { SaveCouponComponent } from 'src/app/pages/update-profile/save-coupon/save-coupon.component';
// import { error } from 'console';
import { UpdateProfileComponent } from 'src/app/pages/update-profile/update-profile.component';
import { AuthService } from 'src/app/service/auth.service';
import { DialogStateService } from 'src/app/service/dialog-state.service';
import { LayoutService } from 'src/app/service/layout.service';

@Component({
  selector: 'app-dashboard-layout',
  templateUrl: './dashboard-layout.component.html',
  styleUrls: ['./dashboard-layout.component.scss']
})
export class DashboardLayoutComponent implements OnInit {

  leftSidebar: boolean = false;
  checkNewUser: any;
  billingPath: boolean = this.router.url === '/billing';
  userProfilePath: boolean = this.router.url === '/userProfile'
  subscription:any|Subscription
  sidebarstatus:any

  constructor(
    public layoutService: LayoutService,
    private router: Router,
    private dialog: MatDialog,
    private dialogStateService: DialogStateService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.subscription = this.layoutService.sidebarstatusdata$.subscribe((res:any) =>{
      this.sidebarstatus = JSON.parse(localStorage.getItem('sidebar') || res)    
    })
    // if (localStorage.getItem('usrCompObj')) {
    //   localStorage.setItem('sidebar', 'true')
    // } else {
    //   this.router.navigateByUrl('')
    // }

  

   
  
    
  }

  get isNavTreeShow() {
    let bool: Boolean = this.layoutService.getSidebarStatus;
    return bool;
  }

  checkForNewUser(){
    // let accessToken = localStorage.getItem('responseAccessToken') || '';
    const verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '')
    let accessToken = verifyStatus?.access_token
    this.authService.userDetailCheck(btoa(accessToken)).subscribe((resp: any) => {
      this.checkNewUser = resp.object.userDetails;
      let cardDetails = resp.object.cardDetails;
      localStorage.setItem('cardDetails',cardDetails); 
      if (this.checkNewUser == false)
      {             
                      
        
      }
      
      else if(cardDetails == false)      
    {
        this.openCouponPopup();
      }  
    },
    (err)=>{
      // console.log('error in isUserDetailPresent in dashboard: ',err);
    }
    );
  }

  openUpdateProfile() {
    this.dialogStateService.setDialogState(true);
    if(this.dialogStateService.getDialogState()){
      const dialog = this.dialog.open(UpdateProfileComponent, {
        backdropClass: 'backdrop-background',
        disableClose: false
  
      }); 
    }
    
    

  }

  openCouponPopup(){
    const dialog = this.dialog.open(SaveCouponComponent, {
      backdropClass: 'backdrop-background',
      disableClose: true

    });
  }
 

  
}
