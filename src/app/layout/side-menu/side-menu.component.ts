import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonService } from 'src/app/service/common.service';
import { LayoutService } from 'src/app/service/layout.service';

@Component({
  selector: 'app-side-menu',
  templateUrl: './side-menu.component.html',
  styleUrls: ['./side-menu.component.scss']
})
export class SideMenuComponent implements OnInit {

  menuItem: any[] = [
    {
      name: 'Blaze',
      icon: 'send',
      link: 'https://blaze.alore.io/',
    },
    {
      name: 'Campaign',
      icon: 'document',
      link: 'https://campaign.alore.io/',
    },
    // {
    //   name: 'Table',
    //   icon: 'folder',
    //   link: 'http://app.alore.io/',
    // },
    // {
    //   name: 'Docs',
    //   icon: 'mail',
    //   link: 'https://docs.alore.io/',
    // },
    // {
    //   name: 'Database',
    //   icon: 'search',
    //   link: 'http://database.alore.io/',
    // },
  ];

  isProfileLoaded: boolean = false;
  userImage =  "";
  isUserImagePresent: boolean = false;
  userInitials = "";
  constructor(
    public layoutService: LayoutService,
    private router: Router,
    private commonService: CommonService
  ) { }

  ngOnInit(): void {
    this.commonService.getUserProfileImage().subscribe((resp: any) => {
      //  console.log('response in sidebar: ',resp); 
      if(resp.responseCodeJson.code === 200){
        this.userImage = resp.object.profilePicture;

        if(this.userImage != ""){
            this.isUserImagePresent = true;
        }

        else{
            this.userInitials = resp.object.firstName.charAt(0) + resp.object.lastName.charAt(0);
        }
        
        this.isProfileLoaded = true;
      }
    })
  }

  get getNavStatus() {
    let bool: Boolean = this.layoutService.sidebar.value;
    return bool;
  }
  
  toggleSidebar(){
    this.layoutService.updateSidebarStatus(!this.getNavStatus)
  }
  
  redirectToUrl(url : string) {
    window.location.href = url
  }
  
  logout() {
    const alert = this.commonService.openAlertDialog(
      'You are attempting to log out of Campaign',
      'Are you sure want to logout ?',
      true,
      '',
      'Log out'
    );
    alert.afterClosed().subscribe((result : boolean) => {
      if (result) {
        localStorage.clear()
        this.router.navigateByUrl('')
      }
    })
  }

  userProfile(){
    this.router.navigate(['userProfile'])
  }
}
