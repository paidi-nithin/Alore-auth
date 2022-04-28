import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-sign-up-confirmation',
  templateUrl: './sign-up-confirmation.component.html',
  styleUrls: ['./sign-up-confirmation.component.scss'],
})
export class SignUpConfirmationComponent implements OnInit {
  success: boolean = true;

  constructor() {}

  ngOnInit(): void {}

  onExploreClick(): void {
    this.success = false;
  }
}
