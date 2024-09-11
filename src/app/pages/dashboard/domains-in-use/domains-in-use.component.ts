import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-domains-in-use',
  templateUrl: './domains-in-use.component.html',
  styleUrls: ['./domains-in-use.component.scss']
})
export class DomainsInUseComponent implements OnInit {
  breadcrumbData:any = [
    {
      name: 'Admin Portal',
      link: '/dashboard',
    },
    {
      name: 'Domains in use',
      link: '/dashboard/domains-in-use'
    },

  ]

  constructor() { }

  ngOnInit(): void {
  }

}
