import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { NotificationService } from 'src/app/service/notification.service';
import { NotificationEnum } from '../../../model/notification-enum';
import { FormControl } from '@angular/forms';
import { userInviteService } from 'src/app/service/user-invites.service';

@Component({
  selector: 'app-add-teammate-dialog',
  templateUrl: './add-teammate-dialog.component.html',
  styleUrls: ['./add-teammate-dialog.component.scss']
})
export class AddTeammateDialogComponent implements OnInit {

  isUserShareDataFetched: boolean = false;
  disabledButton: boolean = false;
  shareListSelect = new FormControl();
  usersfromSameDomailList: any = []
  searchResults: any[]=[];
  addedUserList: any[]=[{
    "name" : "Divyansh Kamboj",
    "email": "divyansh@alore.io",
    "image": null,
    'intials' : "DK"
  }];
  onlyTimeZoneNames:any[]=[];
  selectedData: any;
  showEmptyState: boolean = false;
  owner : any = {}
   
  ngOnInit(): void {

    this.userInviteService.getAllTeammates().subscribe((resp: any) => {
      
      if(resp.object.users === null){
        this.showEmptyState = true;
      }
      
      else{
        resp.object.users.forEach((user: any) => {
      
        let userInitials = ''


        if(user.profilePicture == null || user.profilePicture == ''){
          userInitials = user.firstName.charAt(0) + user.lastName.charAt(0);
        }

        this.usersfromSameDomailList.push({
          "name" : user.firstName +' '+user.lastName,
          "email": user.emailId,
          "image": user.profilePicture,
          'intials' : userInitials
        })
      });
    }

      this.isUserShareDataFetched = true;
      })
    
  }

  constructor(
    public dialogRef: MatDialogRef<AddTeammateDialogComponent>,
    private toastNotification: NotificationService,
    public userInviteService: userInviteService
  ) { }

  submitTeamMateDetails(){

  }

  onKeyDown(value:any) { 
    this.searchResults = this.search(value.value);
    this.onlyTimeZoneNames = this.searchResults;
    if(value.value == ''){
      this.onlyTimeZoneNames = this.addedUserList;
    }
  }

  search(value: any) { 
    let filter = value.toLowerCase();
    return this.addedUserList.filter((option: string) => option.toLowerCase().includes(filter));
  }

  triggerEvent(event:any){
  }

  changeUserRole(index: number){

  }

  getRole(roleType: number) {
    switch (roleType) {
      case 1:
        return 'Owner'
        break;
      case 2:
        return 'Creator'
        break;
      // case 3:
      //   return 'Manager'
      //   break;
      case 4:
        return 'Editor'
        break;
      case 5:
        return 'Owner'
        break;

      default:
        return ''
        break;
    }
  }

}
