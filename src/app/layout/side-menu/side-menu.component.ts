import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
import { CommonService } from 'src/app/service/common.service';
import { LayoutService } from 'src/app/service/layout.service';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';
import { environment } from 'src/environments/environment';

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
      loader: false
    },
    {
      name: 'Campaign',
      icon: 'document',
      link: 'https://campaign.alore.io/',
      loader: false
    },
    // {
    //   name: 'Table',
    //   icon: 'folder',
    //   link: 'http://app.alore.io/',
    //   loader:false
    // },
    // {
    //   name: 'Docs',
    //   icon: 'mail',
    //   link: 'https://docs.alore.io/',
    //   loader:false
    // },
    // {
    //   name: 'Database',
    //   icon: 'search',
    //   link: 'http://database.alore.io/',
    //   loader:false
    // },
  ];

  isProfileLoaded: boolean = false;
  userImage = "";
  isUserImagePresent: boolean = false;
  userInitials = "";

  constructor(
    public layoutService: LayoutService,
    public loginWorkflow: LoginWorkflowService,
    private router: Router,
    private commonService: CommonService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.commonService.getUserProfileImage().subscribe((resp: any) => {
      //  console.log('response in sidebar: ',resp); 
      if (resp.responseCodeJson.code === 200) {
        this.userImage = resp.object.profilePicture;

        if (this.userImage != "") {
          this.isUserImagePresent = true;
        }

        else {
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

  toggleSidebar() {
    this.layoutService.updateSidebarStatus(!this.getNavStatus)
  }

  redirectToUrl(item: any) {
    const url = item.link
    for (let each of this.menuItem) {
      if (each.name == item.name) {
        each.loader = true
      } else {
        each.loader = false
      }
    }
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    if (url.includes('campaign')) {
      this.loginWorkflow.validateUser(token, 'campaign.alore.io');

    } else if (url.includes('blaze')) {
      this.loginWorkflow.validateUser(token, 'blaze.alore.io');

    } else if (url.includes('localhost')) {
      this.loginWorkflow.validateUser(token, 'localhost:4200');
    }
    
    else {
      window.location.href = url;
    }
    setTimeout(() => {
      for (let each of this.menuItem) {
        each.loader = false;
      }
    }, 5000);
  }

  doLogout() {
    const alert = this.commonService.openAlertDialog(
      'You are attempting to log out !',
      'Are you sure want to logout ?',
      true,
      '',
      'Log out'
    );
    alert.afterClosed().subscribe((result: boolean) => {
      if (result) {
        let token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
        this.authService.saveActivity(1, token).subscribe((resp: any) => {
          this.loginWorkflow.submitButton.next(false);
          if (resp.responseCodeJson.code == 200) {
            if (window && (window as any).fcWidget) {
              console.log("fcwidget is cleared");
              (window as any).fcWidget.user.clear();
            }
            localStorage.clear();
            this.router.navigateByUrl('');
          }
        });

      }
    })
  }

  userProfile() {
    // this.router.navigate(['userProfile'])
    this.router.navigateByUrl('/userProfile')
  }

  getIcon(type: string): string {
    return '../../../assets/icons/icon-' + type + '.svg';
  }
}
