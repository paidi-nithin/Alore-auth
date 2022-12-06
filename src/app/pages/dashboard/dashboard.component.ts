import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ICampaignTabs, IHomeSideBar } from '../../dashboard';
import { MatDialog } from '@angular/material/dialog';
import { AddTeammateDialogComponent } from './add-teammate-dialog/add-teammate-dialog.component';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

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
  activeTab: string = ''

  constructor(
    private dialog: MatDialog,
    private route : Router
  ) { }

  ngOnInit(): void {
    this.activeTab = 'Users'
    // this.openAddTeamMateDialog()
  }

  logout() {
    localStorage.clear()
    this.route.navigateByUrl('')
  }

  get getLocalActiveProduct() {
    if (!localStorage.getItem('activeProduct')) {
      return 'Drip Campaigner'
    } else {
      return localStorage.getItem('activeProduct')
    }
  }

  get breadcrumbData() {
    return [
      {
        name: 'Admin Portal',
        link: '/dashboard',
      },
      {
        name: this.getLocalActiveProduct,
        link: '/dashboard'
      },
    ];
  }

  openAddTeamMateDialog() {
    const dialog = this.dialog.open(AddTeammateDialogComponent, {
      data: {
     
      },
      backdropClass: 'backdrop-background',
    });
  }

}
