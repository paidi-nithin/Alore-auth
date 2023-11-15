import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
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

  constructor(
    public layoutService: LayoutService,
    private router: Router,
    private dialog: MatDialog,
    private dialogStateService: DialogStateService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    if (localStorage.getItem('usrCompObj')) {
      localStorage.setItem('sidebar', 'true')
    } else {
      this.router.navigateByUrl('')
    }

    // const isDialogOpen = this.dialogStateService.getDialogState();
    // if (isDialogOpen) {
    //   this.openUpdateProfile();
    // }

    if (this.router.url === '/billing') {
      // Stop the function execution
      this.router.navigate(['/billing']);
    }

    if(!this.billingPath && !this.userProfilePath){
      this.checkForNewUser();
    }

    // if(!this.userProfilePath){
    //   this.checkForNewUser();
    // }

  
    
  }

  get isNavTreeShow() {
    let bool: Boolean = this.layoutService.getSidebarStatus;
    return bool;
  }

  checkForNewUser(){
    let accessToken = localStorage.getItem('responseAccessToken') || '';
    this.authService.userDetailCheck(btoa(accessToken)).subscribe((resp: any) => {
      // console.log('response in sign in in dashboard: ',resp);
      // debugger;
      this.checkNewUser = resp.object.userDetails;
      // console.log('checkNewUser: ',this.checkNewUser);
      // console.log('checkNewUser: ',typeof this.checkNewUser);
      // console.log('cardDetails: ',resp.object.cardDetails);
      let cardDetails = resp.object.cardDetails;
      localStorage.setItem('cardDetails',cardDetails); 
      if (this.checkNewUser == false)
      {             
          this.openUpdateProfile();            
        
      }
      
      else if(cardDetails == false)      
    {
        console.log('inside card details from dashboard comp')
        this.openCouponPopup();
      }

      // else if (this.router.url === '/billing') {
      //   // Stop the function execution
      //   this.router.navigate(['/billing']);
      // }
      else{
        console.log('do nothing');
      }
     
    },
    (err)=>{
      console.log('error in isUserDetailPresent in dashboard: ',err);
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
