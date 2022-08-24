import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-guest-dashboard-data',
  templateUrl: './guest-dashboard-data.component.html',
  styleUrls: ['./guest-dashboard-data.component.scss']
})
export class GuestDashboardDataComponent implements OnInit {

  disabledButton: boolean = false;
  neutral: boolean = false;

  constructor() { }

  ngOnInit(): void {
  }

}
