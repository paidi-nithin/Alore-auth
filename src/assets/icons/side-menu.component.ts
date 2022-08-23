import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { CommonService } from 'src/app/service/core/common.service';
import { LayoutService } from 'src/app/service/core/layout.service';
import { environment } from 'src/environments/environment';
import { ProfileComponent } from 'src/app/pages/profile/profile.component';

@Component({
  selector: 'app-side-menu',
  templateUrl: './side-menu.component.html',
  styleUrls: ['./side-menu.component.scss'],
})
export class SideMenuComponent implements OnInit {

   faqSection: any;

  menuItem: any[] = [
    {
      name: 'campaign',
      icon: 'send',
      link: '/inbox',
    },
    {
      name: 'report',
      icon: 'document',
      link: '/report',
    },
    {
      name: 'database',
      icon: 'folder',
      link: '/database',
    },
    {
      name: 'inbox',
      icon: 'mail',
      link: '/campaign',
    },
    {
      name: 'prospector',
      icon: 'search',
      link: '/prospector',
    },
  ];



  constructor(
    public layoutService: LayoutService,
    private commonService: CommonService,
    private router: Router,
    private dialog: MatDialog,
  ) {}

  ngOnInit(): void {}



  getIcon(type: string): string {
    return this.commonService.getIcon(type);
  }

  redirect(menuName: string) {
    switch (menuName) {
      case 'campaign':
        this.router.navigate(['campaign']);
        break;

      default:
        break;
    }
  }

  get getNavStatus() {
    let bool: Boolean = this.layoutService.getSidebarStatus;
    return bool;
  }

  openProfile() {
    const dialogRef = this.dialog.open(ProfileComponent, {

    })
  }

  doLogout() {
    const alert = this.layoutService.openAlertDialog(
      'You are attempting to log out of Campaign',
      'Are you sure want to logout ?',
      true,
      'number_Mail_Icon',
      'Log out'
    );
    alert.afterClosed().subscribe((result) => {
      if (result) {
        this.layoutService.doLogout();
      }
    });
  }

  toggleSidebar(){
    this.layoutService.updateSidebarStatus(!this.getNavStatus)
  }
}
