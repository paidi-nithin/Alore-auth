import { Component, ComponentFactoryResolver, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, RequiredValidator } from '@angular/forms';
import { Router } from '@angular/router';
import { IuserProfile } from 'src/app/model/user';
import { UserSettingService } from 'src/app/service/user-setting.service';

@Component({
  selector: 'app-update-profile',
  templateUrl: './update-profile.component.html',
  styleUrls: ['./update-profile.component.scss']
})
export class UpdateProfileComponent implements OnInit {

  

  userData = new FormGroup({
    firstName: new FormControl('', Validators.required),
    lastName: new FormControl('', Validators.required),
    jobTitle: new FormControl('', Validators.required),
    file: new FormControl('', Validators.required),
    fileSource: new FormControl('', Validators.required),
  })
 
  returnUrl: string = '';
  // public selectedFile: File | null = null;
  
  constructor(
    private userSetting : UserSettingService,
    private router: Router,
  ) { 
   
  }

  ngOnInit(): void {

    console.log(this.userData.value)
    
  }

  url="../../../assets/icons/upload_file_icon.svg"

  isSelected(event  : any) {
    // console.log(event)
    // this.selectedFile = <File>event.target.files[0];
    if (event.target.files.length > 0) {
      const file = event.target.files[0].name;
      console.log(file)
      this.userData.patchValue({
        fileSource: file
      });
    }
  }

  getUserData() {

    const userProfileData : IuserProfile = {
      firstName: this.userData.value.firstName,
      lastName: this.userData.value.lastName,
      jobTitle: this.userData.value.jobTitle
    }

    this.userSetting.getUpdateProfile(userProfileData).subscribe((resp) => {
        console.log(resp)
        console.log(this.userData.value)
    })

    const formData = new FormData();
    formData.append('file', this.userData.get('fileSource')?.value);
   
    this.userSetting.uploadImage(formData)
      .subscribe(res => {
        console.log(res);
        alert('Uploaded Successfully.');
      })
  }

}
