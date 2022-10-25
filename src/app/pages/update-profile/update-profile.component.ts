import { Component, Injectable, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, RequiredValidator } from '@angular/forms';
import { Router } from '@angular/router';
import { IuserProfile } from 'src/app/model/user';
import { UserSettingService } from 'src/app/service/user-setting.service';



@Component({
  selector: 'app-update-profile',
  templateUrl: './update-profile.component.html',
  styleUrls: ['./update-profile.component.scss']
})

@Injectable({
  providedIn: 'root'
})
export class UpdateProfileComponent implements OnInit {

  

  userData = new FormGroup({
    firstName: new FormControl('', Validators.required),
    lastName: new FormControl('', Validators.required),
    jobTitle: new FormControl('', Validators.required),
  })
 
  returnUrl: string = '';
  selectedFile: any;
  constructor(
    private userSetting : UserSettingService,
    private router: Router,
    
  ) { 
   
  }

  ngOnInit(): void {
    
  }

  url="../../../assets/icons/upload_file_icon.svg"

  onFileSelected(event: any){
    this.selectedFile = event.target.files[0];
    console.log(event);
    console.log(this.selectedFile)
  }

  getUserData() {
    
   let fd = new FormData();
    const userProfileData : IuserProfile = {
      firstName: this.userData.value.firstName,
      lastName: this.userData.value.lastName,
      jobTitle: this.userData.value.jobTitle
    }

    fd.append('image', this.selectedFile, this.selectedFile.name);

    this.userSetting.getUpdateProfile(userProfileData).subscribe((resp) => { });

    this.userSetting.uploadImage(fd)
      .subscribe(res => {
        alert('Uploaded Successfully.');
      })
  }

}
