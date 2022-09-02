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
    private router: Router,
    private commonService: CommonService
  ) { }

  ngOnInit(): void {
  }

  get getNavStatus() {
    let bool: Boolean = this.layoutService.sidebar.value;
    return bool;
  }
  
  toggleSidebar(){
    this.layoutService.updateSidebarStatus(!this.getNavStatus)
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
}
