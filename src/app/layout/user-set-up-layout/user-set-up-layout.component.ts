import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-user-set-up-layout',
  templateUrl: './user-set-up-layout.component.html',
  styleUrls: ['./user-set-up-layout.component.scss']
})
export class UserSetUpLayoutComponent implements OnInit {

  constructor(
    private router: ActivatedRoute,
  ) { }

  ngOnInit(): void {
    // console.log('this.router',this.router)
  }

 


}
