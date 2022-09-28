import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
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
  })

  constructor(
    private userSetting : UserSettingService
  ) { }

  ngOnInit(): void {
    
  }

  getUserData() {
    this.userSetting.getUpdateProfile(this.userData.value).subscribe((resp) => {
        console.log(resp)
        console.log(this.userData.value)
    })
  }

}
