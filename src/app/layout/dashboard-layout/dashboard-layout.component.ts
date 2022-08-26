import { Component, OnInit } from '@angular/core';
import { LayoutService } from 'src/app/service/layout.service';

@Component({
  selector: 'app-dashboard-layout',
  templateUrl: './dashboard-layout.component.html',
  styleUrls: ['./dashboard-layout.component.scss']
})
export class DashboardLayoutComponent implements OnInit {

  leftSidebar: boolean = false;

  constructor(
    public layoutService: LayoutService
  ) { }

  ngOnInit(): void {
  }

  get isNavTreeShow() {
    let bool: Boolean = this.layoutService.getSidebarStatus;
    return bool;
  }
}
