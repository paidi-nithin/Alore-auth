import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-invites-dashboard-data',
  templateUrl: './invites-dashboard-data.component.html',
  styleUrls: ['./invites-dashboard-data.component.scss']
})
export class InvitesDashboardDataComponent implements OnInit {

  disabledButton: boolean = false;
  neutral: boolean = false;


  constructor() { }

  ngOnInit(): void {
  }

}
