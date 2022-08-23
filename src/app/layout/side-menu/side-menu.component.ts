import { Component, OnInit } from '@angular/core';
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
    private layoutService: LayoutService
  ) { }

  ngOnInit(): void {
  }


  get getNavStatus() {
    let bool: Boolean = this.layoutService.getSidebarStatus;
    return bool;
  }
  
  toggleSidebar(){
    this.layoutService.updateSidebarStatus(!this.getNavStatus)
  }
}
