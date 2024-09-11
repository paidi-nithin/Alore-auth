import { Component, OnInit } from '@angular/core';
import { CommonService } from 'src/app/service/common.service';

@Component({
  selector: 'app-alerts',
  templateUrl: './alerts.component.html',
  styleUrls: ['./alerts.component.scss']
})
export class AlertsComponent implements OnInit {
  breadcrumbData:any = [
    {
      name: 'Admin Portal',
      link: '/dashboard',
    },
    {
      name: 'Alerts',
      link: '/dashboard/product-updates'
    },

  ]

  constructor(
    public commonService :CommonService
  ) { }

  ngOnInit(): void {
  }

}
