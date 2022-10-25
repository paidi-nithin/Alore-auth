import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { FormControl, FormGroup } from '@angular/forms';
@Component({
  selector: 'app-change-password-dialog',
  templateUrl: './change-password-dialog.component.html',
  styleUrls: ['./change-password-dialog.component.scss']
})
export class ChangePasswordDialogComponent implements OnInit {
  
  disabledButton: boolean = false;
  userId: string = "";

  passwordChangeForm: FormGroup = new FormGroup({
    currentPasssword : new FormControl(''),
    newPassword: new FormControl(''),
    confirmPasssword: new FormControl(''),

});
  constructor(
    public dialogRef: MatDialogRef<ChangePasswordDialogComponent>
  ) { }

  ngOnInit(): void {
  }

  onPasswordReset(){

    let newPassord = this.passwordChangeForm.get("newPassword")?.value;
    let currentPassword = this.passwordChangeForm.get("confirmPasssword")?.value;
    
    if(newPassord != currentPassword){

    }
    
    else{
      const payload = {
        userId : this.userId,
        newPassword: this.passwordChangeForm.get("newPassword")?.value
      }
    }

  }

}
