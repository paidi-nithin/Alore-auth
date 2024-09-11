import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-stats',
  templateUrl: './stats.component.html',
  styleUrls: ['./stats.component.scss']
})
export class StatsComponent implements OnInit {
  breadcrumbData:any = [
    {
      name: 'Admin Portal',
      link: '/dashboard',
    },
    {
      name: 'Stats',
      link: '/dashboard/stats'
    },

  ]

  constructor() { }

  ngOnInit(): void {
  }

}
