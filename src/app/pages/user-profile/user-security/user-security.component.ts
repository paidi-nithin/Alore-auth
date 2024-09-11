import { Component, Input, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ChangePasswordDialogComponent } from './change-password-dialog/change-password-dialog.component';
import { UserInfoService } from 'src/app/service/userInfo.service';

@Component({
  selector: 'app-user-security',
  templateUrl: './user-security.component.html',
  styleUrls: ['./user-security.component.scss']
})
export class UserSecurityComponent implements OnInit {
  
  disabledButton: boolean = false;
  createdDate:any='';
  createdDateFormatted: string = '';
  @Input() lastPasswordChangeDate: string = "";
  constructor(
    private dialog: MatDialog,
    private userInfoService: UserInfoService
  ) { }

  ngOnInit(): void {
  }

  // Function to format the last password change date
  formatLastPasswordChangeDate(dateString: string): string {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const date = new Date(dateString);
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();

    // Calculate days ago
    const today = new Date();
    
    const diffTime = Math.abs(today.getTime() - date.getTime());
    const diffDays = Math.ceil(today.getDate() - day);

    // Get the time
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const formattedTime = `${hours}:${(minutes < 10 ? '0' : '')}${minutes}`;

    if (diffDays === 0 ) {
      return `Last set on ${month} ${day}, ${year} ( Today at ${formattedTime})`;
    } else {
      return `Last set on ${month} ${day}, ${year} (${diffDays} days ago at ${formattedTime})`;
    }
}


  // Function to open the change password dialog
  changePasswordDialog(){
    const dialog = this.dialog.open(ChangePasswordDialogComponent, {
      data: {},
      backdropClass: 'backdrop-background',
    });
  }

}
