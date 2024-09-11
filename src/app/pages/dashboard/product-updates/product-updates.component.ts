import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-product-updates',
  templateUrl: './product-updates.component.html',
  styleUrls: ['./product-updates.component.scss']
})
export class ProductUpdatesComponent implements OnInit {
  breadcrumbData:any = [
    {
      name: 'Admin Portal',
      link: '/dashboard',
    },
    {
      name: 'Product Updates',
      link: '/dashboard/product-updates'
    },

  ]

  constructor() { }

  ngOnInit(): void {
  }

}
