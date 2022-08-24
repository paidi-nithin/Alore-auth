import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ICampaignTabs, IHomeSideBar } from '../../dashboard';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  breadcrumbData = [
    {
      name: 'Admin Portal',
      link: '/dashboard',
    },
    {
      name: 'Drip Campaigner',
      link: '/dashboard'
    },
  ];

  payment = [
    {
      title: "Expected Monthly Cost",
      value: "$74,994.00"
    },
    {
      title: "Expected Monthly Cost",
      value: "$74,994.00"
    },
    {
      title: "Expected Monthly Cost",
      value: "$74,994.00"
    },
    {
      title: "Expected Monthly Cost",
      value: "$74,994.00"
    }
  ]

  tabs: ICampaignTabs[] = [
    {
      label: 'Users',
      icon: '#users',
    },
    {
      label: 'Guests',
      icon: '#guest',
    },
    {
      label: 'Billing',
      icon: '#billing',
    },
    {
      label: 'Approval',
      icon: '#approval',
    },
    {
      label: 'Invites',
      icon: '#guest',
    },
  ];

  tabLayoutActive: number = 0;
  tabLayoutActiveIcon: number = 0;
  tabLayoutActiveNumber: number = 0;
  tabLayoutActiveIconNumber: number = 0;

  selectedTab: string = '';
  selectedGuestTab: string = '';
  selectedBillingTab: string = '';
  selectedApprovalTab: string = '';
  selectedInvitesTab: string = '';

  constructor(
    private route : Router
  ) { }

  ngOnInit(): void {



  }

  specificTab(i: number) {
  console.log(i)
    if(i == 0) {
      this.selectedTab = "Users"
    } else if (i == 1){
      this.selectedTab = "Guests"
    } else if(i == 2) {
      this.selectedTab = "Billing"
    } else if (i == 3) {
      this.selectedTab = "Approval"
    } else if (i == 4) {
      this.selectedTab = "Invites"
    }
    console.log(this.selectedTab)
  }

  onTabLayoutClick(index: number): void {
    this.tabLayoutActive = index;
  }

  onTabLayoutClickIcon(index: number): void {
    this.tabLayoutActiveIcon = index;
  }

  onTabLayoutClickNumber(index: number): void {
    this.tabLayoutActiveNumber = index;
  }

  onTabLayoutClickIconNumber(index: number): void {
    this.tabLayoutActiveIconNumber = index;
  }

  logout() {
    localStorage.clear()
    this.route.navigateByUrl('')
  }

}
