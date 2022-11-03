import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { AddProfileImageDialogComponent } from './add-profile-image-dialog/add-profile-image-dialog.component';
import { EditPersonalDetailsDialogComponent } from './edit-personal-details-dialog/edit-personal-details-dialog.component';
import { UserInfoService } from 'src/app/service/userInfo.service';

@Component({
  selector: 'app-user-info',
  templateUrl: './user-info.component.html',
  styleUrls: ['./user-info.component.scss']
})
export class UserInfoComponent implements OnInit {
  
  
  isUserInfoDataFetched: boolean = false;
  isUserImageUploaded: boolean = false;

  userImageUrl: string = "";
  userName : string = "";
  position: string = "";
  companyName: string = "";
  linkedIn : string = "";
  twitter: string = "";
  companyUrl: string = "";
  phone: string = "";
  timeZone: string = "";


  img: any;

  disabledButton: boolean = false;


  constructor(
    private dialog: MatDialog,
    private userInfoService: UserInfoService,
  ) { }

  ngOnInit(): void {
    this.userInfoService.getUserProfile().subscribe((resp: any)=>{
        if(resp.responseCodeJson.code === 200){
          
          this.userName = resp.object?.firstName+" "+resp.object?.lastName;
          this.position = resp.object?.position;
          this.companyName = resp.object?.companyName;
          this.linkedIn = resp.object?.linkedinURL;
          this.twitter = resp.object?.twitterURL;
          this.companyUrl = resp.object?.companyURL;
          this.phone = resp.object?.phoneNumber;
          this.timeZone = resp.object?.timeZone;
          this.userImageUrl = resp.object?.profilePicture;

          this.isUserInfoDataFetched = true;

        }
    });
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
