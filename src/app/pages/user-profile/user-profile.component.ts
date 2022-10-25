import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.scss']
})
export class UserProfileComponent implements OnInit {
  
  breadcrumbData: any[]=[];
  disabledButton: boolean = false;
  tabLayoutActive: number = 0;
  
  constructor() { }

  

  ngOnInit(): void {

    this.breadcrumbData = [
      {
        name: 'Home',
        link: '/',
      },
      {
        name: 'User Name',
        link: '/userProfile'
      },
    ];
  }

  onTabLayoutClick(index: number): void {
    this.tabLayoutActive = index;
  }

  

 

}
