import { Component, EventEmitter, Injectable, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, Validators, RequiredValidator } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationEnum } from 'src/app/model/notification-enum';
import { IuserProfile } from 'src/app/model/user';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';
import { UserSettingService } from 'src/app/service/user-setting.service';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';
import { SaveCouponComponent } from './save-coupon/save-coupon.component';
import { DialogStateService } from 'src/app/service/dialog-state.service';
import { UserInfoService } from 'src/app/service/userInfo.service';
import { CommonService } from 'src/app/service/common.service';
import { CommunicationService } from 'src/app/service/communication.service';



@Component({
  selector: 'app-update-profile',
  templateUrl: './update-profile.component.html',
  styleUrls: ['./update-profile.component.scss']
})

@Injectable({
  providedIn: 'root'
})
export class UpdateProfileComponent implements OnInit {

  referralOptions = [
    { value: 'socialMedia', display: 'Cold Email' },
    { value: 'googleSearch', display: 'Google Search' },
    { value: 'bingeSearch', display: 'Binge Search' },
    { value: 'coldLinkedinMessages', display: 'Cold Linkedin Messages' },
    { value: 'referredbyAcquaintance', display: 'Referred by Acquaintance' },
    { value: 'other', display: 'Others' }
  ];

  userData:any = new FormGroup({
    firstName: new FormControl('', Validators.required),
    lastName: new FormControl('', Validators.required),
    companyName: new FormControl('', Validators.required),
    jobTitle: new FormControl ('', Validators.required),
    referralSource: new FormControl ('', Validators.required),
    otherReferralSource: new FormControl('')
  })

  returnUrl: string = '';
  fileName: string = '';
  // selectedFile: any;
  isImageUploaded: boolean = false;
  token: any;

  img: any;
  fd: any;
  selectedImage: any;
  saveLoader: any = false
  getDataLoader: any = false;

  constructor(
    public loginWorkflow: LoginWorkflowService,
    private userSetting: UserSettingService,
    private CommonService: CommonService,
    private router: Router,
    private route: ActivatedRoute,
    private toastNotification: ToastNotificationService,
    private dialog: MatDialog,
    private usrInfoService: UserInfoService,
    private communicationService: CommunicationService

  ) {
    //  dialogRef.disableClose = true;
  }

  ngOnInit(): void {
    this.token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    this.getUserData()
    this.getuserImage()
  }


  url = "../../../assets/icons/upload_file_icon.svg"

  onFileSelected(event: any) {
    this.selectedImage = event.target.files[0];
    this.fd = new FormData();
    this.fd.append('file', this.selectedImage, this.selectedImage.name);

    this.img = this.selectedImage;
    this.isImageUploaded = true;
    const files = event.target.files;
    if (files.length === 0)
      return;

    const mimeType = files[0].type;
    if (mimeType.match(/image\/*/) == null) {
      return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(files[0]);
    reader.onload = (_event) => {
      this.img = reader.result;

    }
  }



  submit() {
    this.saveLoader = true;
    let fd = new FormData();
    const userProfileData: IuserProfile = {
      firstName: this.userData.value.firstName,
      lastName: this.userData.value.lastName,
      jobTitle: this.userData.value.jobTitle,
      companyName: this.userData.value.companyName,
      referralSource: this.userData.value.referralSource === 'other' 
        ? this.userData.value.otherReferralSource 
        : this.userData.value.referralSource
    };

    this.userSetting.getUpdateProfile(this.token, userProfileData).subscribe((resp: any) => {
      this.saveLoader = false;
      if (resp.responseCodeJson.code === 200) {
        this.communicationService.callingDataFromUserSetupSideBar(2);
        this.router.navigateByUrl('/user-setup/ph-no-validation');
        this.toastNotification.addNotification(
          `${resp.responseCodeJson.message}`,
          ``,
          NotificationEnum.SUCCESS
        );
        if (this.fd) {
          this.uploadImage();
        }
      }
    });
  }

  uploadImage() {

    this.userSetting.uploadImage(this.fd)
      .subscribe((res: any) => {
        if (res.responseCodeJson.code === 200) {
          // this.dialogRef.close();


          this.toastNotification.addNotification(
            'Image successfully uploaded!',
            ``,
            NotificationEnum.SUCCESS
          )



        }
      })

  }


  getUserData() {
    this.getDataLoader = true;
  
    this.usrInfoService.getUserProfile().subscribe((res: any) => {
      if (res.responseCodeJson.code == 200) {
        const userobject = res.object;
        const referralSource = userobject?.source;
  
        const updatedUserData: any = {};
  
        if (userobject?.firstName !== null) updatedUserData.firstName = userobject.firstName;
        if (userobject?.lastName !== null) updatedUserData.lastName = userobject.lastName;
        if (userobject?.jobTitle !== null) updatedUserData.jobTitle = userobject.jobTitle;
        if (userobject?.companyName !== null) updatedUserData.companyName = userobject.companyName;
  
        this.userData.patchValue(updatedUserData);
  
        if (referralSource !== null) {
          if (this.referralOptions.some(option => option.value === referralSource)) {
            this.userData.patchValue({ referralSource: referralSource });
          } else {
            this.userData.patchValue({
              referralSource: 'other',
              otherReferralSource: referralSource
            });
          }
        }
  
        this.onReferralSourceChange();
        this.getDataLoader = false;
      }
    });
  }
  

  getuserImage() {
    this.CommonService.getUserProfileImage().subscribe((res: any) => {
      this.getDataLoader = false;
      if (res.responseCodeJson.code == 200) {
        if (res.object.profilePicture) {
          this.isImageUploaded = true
          this.img = res.object.profilePicture

        }


      }
    })

  }



  

  onReferralSourceChange() {
    const referralSource = this.userData?.get('referralSource')?.value;
    if (referralSource === 'other') {
      this.userData?.get('otherReferralSource')?.setValidators(Validators.required);
    } else {
      this.userData?.get('otherReferralSource')?.clearValidators();
    }
    this.userData?.get('otherReferralSource')?.updateValueAndValidity();
  }

}


