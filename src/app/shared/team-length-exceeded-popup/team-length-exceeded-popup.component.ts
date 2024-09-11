import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AddTeammateDialogComponent } from 'src/app/pages/dashboard/add-teammate-dialog/add-teammate-dialog.component';
import { CommunicationService } from 'src/app/service/communication.service';

@Component({
  selector: 'app-team-length-exceeded-popup',
  templateUrl: './team-length-exceeded-popup.component.html',
  styleUrls: ['./team-length-exceeded-popup.component.scss']
})
export class TeamLengthExceededPopupComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<AddTeammateDialogComponent>,
    private communicationservice:CommunicationService,
    private router: Router,
  ) { }

  ngOnInit(): void {
  }

  gotoPlans(){
    this.communicationservice.callingdataFromSidebar('Plans')
    this.router.navigateByUrl('/dashboard/plans')
    this.dialogRef.close()


  }

}
