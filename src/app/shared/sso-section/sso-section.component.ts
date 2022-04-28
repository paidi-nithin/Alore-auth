import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-sso-section',
  templateUrl: './sso-section.component.html',
  styleUrls: ['./sso-section.component.scss']
})
export class SsoSectionComponent implements OnInit {

  @Input() headerText!: string;
  constructor() { }

  ngOnInit(): void {
  }

}
