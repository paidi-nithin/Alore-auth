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
  fileName: string = '';
  // selectedFile: any;
  isImageUploaded: boolean = false;
  token: any;

  img : any;
  fd: any;
  selectedImage: any;
  disableUploadBtn:boolean = true;
  
  constructor(
    public loginWorkflow: LoginWorkflowService,
    public dialogRef: MatDialogRef<UpdateProfileComponent>,
    private userSetting : UserSettingService,
    private router: Router,
    private route: ActivatedRoute,
    private toastNotification: ToastNotificationService,
    private dialog: MatDialog,
    private dialogStateService: DialogStateService
    
  ) { 
   dialogRef.disableClose = true;
  }

  ngOnInit(): void {
    this.token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    // this.saveCoupon();
  }

 
  url="../../../assets/icons/upload_file_icon.svg"

  onFileSelected(event: any){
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
        // this.message = "Only images are supported.";
        return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(files[0]); 
    reader.onload = (_event) => { 
        this.img = reader.result; 
        this.disableUploadBtn = false;
    }
  }

  

  getUserData() {
  
   let fd = new FormData();
    const userProfileData : IuserProfile = {
      firstName: this.userData.value.firstName,
      lastName: this.userData.value.lastName,
      jobTitle: this.userData.value.jobTitle
    }
    this.userSetting.getUpdateProfile(this.token ,userProfileData).subscribe((resp: any) => { 
      console.log('response in getUpdateProfile: ',resp);
      if(resp.responseCodeJson.code === 200) {

        this.toastNotification.addNotification(
          `${resp.responseCodeJson.message}`,
          ``,
          NotificationEnum.SUCCESS
        )
        this.uploadImage();
        // this.disableUploadBtn = false;

      }
    });

    // this.loginWorkflow.validateUser(
    //   this.token,
    //   this.returnUrl,
    // )
    // console.log(this.token)
    // console.log(this.returnUrl)
  }

  uploadImage(){
    
    this.userSetting.uploadImage(this.fd)
    .subscribe((res: any) => {
      if (res.responseCodeJson.code === 200) {       
        this.toastNotification.addNotification(
          'Image successfully uploaded!',
          ``,
          NotificationEnum.SUCCESS
        )
        // this.dialogStateService.setDialogState(false);

        // let cardDetails = localStorage.getItem('cardDetails');
        // console.log('cardDetails in updateProfile component: ',cardDetails);
        // console.log('type of cardDetails in updateProfile component: ',typeof cardDetails);
        // if(cardDetails == 'false'){
        //   this.openCouponPopup();
        // }
        
        
      }
    })

    //this.openCouponPopup()
  }

  openCouponPopup(){
    const dialog = this.dialog.open(SaveCouponComponent, {
      backdropClass: 'backdrop-background',
      disableClose: true

    });
  }


}
