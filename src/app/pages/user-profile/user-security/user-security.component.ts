import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ChangePasswordDialogComponent } from './change-password-dialog/change-password-dialog.component';

@Component({
  selector: 'app-user-security',
  templateUrl: './user-security.component.html',
  styleUrls: ['./user-security.component.scss']
})
export class UserSecurityComponent implements OnInit {
  
  disabledButton: boolean = false;
  
  constructor(
    private dialog: MatDialog,
  ) { }

  ngOnInit(): void {
  }

  changePasswordDialog(){
    const dialog = this.dialog.open(ChangePasswordDialogComponent, {
      data: {
     
      },
      backdropClass: 'backdrop-background',
    });
  }

}
