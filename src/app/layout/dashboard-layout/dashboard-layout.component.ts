import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LayoutService } from 'src/app/service/layout.service';

@Component({
  selector: 'app-dashboard-layout',
  templateUrl: './dashboard-layout.component.html',
  styleUrls: ['./dashboard-layout.component.scss']
})
export class DashboardLayoutComponent implements OnInit {

  leftSidebar: boolean = false;

  constructor(
    public layoutService: LayoutService,
    private router: Router
  ) { }

  ngOnInit(): void {
    if (localStorage.getItem('usrCompObj')) {
      localStorage.setItem('sidebar', 'true')
    } else {
      this.router.navigateByUrl('')
    }
  }

  get isNavTreeShow() {
    let bool: Boolean = this.layoutService.getSidebarStatus;
    return bool;
  }
}
