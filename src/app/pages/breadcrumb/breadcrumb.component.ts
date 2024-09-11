import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { CommunicationService } from 'src/app/service/communication.service';

@Component({
  selector: 'app-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss'],
})
export class BreadcrumbComponent implements OnInit {
  @Input() data: any;
  @Output() selectedLink = new EventEmitter<string>();

  constructor(
    private router: Router,
    private communicationservice: CommunicationService
  ) {}

  ngOnInit(): void {}

  navigate(link: string,name:any) {
    this.communicationservice.callingdataFromSidebar(name)
    this.selectedLink.emit(link)
    this.router.navigateByUrl(link);
  }
}
