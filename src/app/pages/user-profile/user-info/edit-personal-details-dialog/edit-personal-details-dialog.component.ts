import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-edit-personal-details-dialog',
  templateUrl: './edit-personal-details-dialog.component.html',
  styleUrls: ['./edit-personal-details-dialog.component.scss']
})
export class EditPersonalDetailsDialogComponent implements OnInit {
  

  disabledButton: boolean = false;
  tabLayoutActive: number = 0;
  userId: string = "";
  
  firstName: string = "";
  lastName: string = "";
  companyName: string = "";
  linkedInUrl: string = "";
  twitterUrl: string = "";
  companyUrl: string = "";
  timezone: string = "";
  contactNo: string = "";

  constructor(
    public dialogRef: MatDialogRef<EditPersonalDetailsDialogComponent>
  ) { }
  

  ngOnInit(): void {
  }

  onTabLayoutClick(index: number): void {
    this.tabLayoutActive = index;
  }

  getUserDetails(){

  }

  submitUserDetails(){
    
  }

}
