import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { AddProfileImageDialogComponent } from './add-profile-image-dialog/add-profile-image-dialog.component';
import { EditPersonalDetailsDialogComponent } from './edit-personal-details-dialog/edit-personal-details-dialog.component';

@Component({
  selector: 'app-user-info',
  templateUrl: './user-info.component.html',
  styleUrls: ['./user-info.component.scss']
})
export class UserInfoComponent implements OnInit {
  
  userInfoForm: FormGroup = new FormGroup({
      name : new FormControl(''),
      position: new FormControl(''),
      companyName: new FormControl(''),
      linkedIn : new FormControl(''),
      twitter: new FormControl(''),
      companyUrl: new FormControl(''),
      phone: new FormControl(''),
      timeZone: new FormControl('')
  });

  img: any;

  disabledButton: boolean = false;


  constructor(
    private dialog: MatDialog,
  ) { }

  ngOnInit(): void {
  }

  editPersonalDetailsDialog() {
    const dialog = this.dialog.open(EditPersonalDetailsDialogComponent, {
      data: {
     
      },
      backdropClass: 'backdrop-background',
    });
  }

  uploadImageDialog() {
    const dialog = this.dialog.open(AddProfileImageDialogComponent, {
      
      backdropClass: 'backdrop-background',
    });
  }

}
