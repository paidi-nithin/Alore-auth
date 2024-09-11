import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { FormControl, FormGroup, Validators } from '@angular/forms'; // Import Validators
import { UserSettingService } from 'src/app/service/user-setting.service';
import { AuthService } from 'src/app/service/auth.service';
import { NotificationService } from 'src/app/service/notification.service';
import { NotificationEnum } from 'src/app/model/notification-enum';
import { UserControllerService } from 'src/app/service/user-controller.service';

interface IPasswordValidator {
  status: boolean;
  label: string;
}

@Component({
  selector: 'app-change-password-dialog',
  templateUrl: './change-password-dialog.component.html',
  styleUrls: ['./change-password-dialog.component.scss']
})
export class ChangePasswordDialogComponent implements OnInit {
  
  disabledButton: boolean = false;
  userId: string = "";
  eyeIconColorNewPassword: string = 'primary';
  eyeIconColorConfirmPassword: string = 'primary';
  resetloader:any = false;
  newPasswordVisible: boolean = true;
  confirmPasswordVisible: boolean = true;
  mismatch: boolean = false;
  passwordValidator: IPasswordValidator[] = [
    {
      status: false,
      label: '1 uppercase chars',
    },
    {
      status: false,
      label: '1 lowercase chars',
    },
    {
      status: false,
      label: '1 special chars',
    },
    {
      status: false,
      label: '1 number',
    },
    {
      status: false,
      label: 'min 12 chars',
    },
  ];

  passwordChangeForm: FormGroup = new FormGroup({
    newPassword: new FormControl('', [
      Validators.required,
      Validators.minLength(12),
      Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{12,}$/)
    ]), 
    confirmPasssword: new FormControl('', Validators.required),
  });

  constructor(
    public dialogRef: MatDialogRef<ChangePasswordDialogComponent>,
    private Usersettingservice:AuthService,
    private notificationService: NotificationService,
    private userInfoService:UserControllerService
  ) { }

  ngOnInit(): void {
    // Subscribe to value changes in newPassword and confirmPasssword controls
    this.passwordChangeForm.get('confirmPasssword')?.valueChanges.subscribe(() => {
      const newPassword = this.passwordChangeForm.get("newPassword")?.value;
      const confirmPassword = this.passwordChangeForm.get("confirmPasssword")?.value;
      
      this.mismatch = newPassword !== confirmPassword;
    });

    this.passwordChangeForm.get('newPassword')?.valueChanges.subscribe(() => {
      const password = this.passwordChangeForm.get('newPassword')?.value;
      this.validatePassword(password);
    });
  }

  validatePassword(password: string): void {
    this.passwordValidator[0].status = /[A-Z]/.test(password);
    this.passwordValidator[1].status = /[a-z]/.test(password);
    this.passwordValidator[2].status = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/.test(password);
    this.passwordValidator[3].status = /\d/.test(password);
    this.passwordValidator[4].status = password.length >= 12;
  }

  onPasswordReset(){
    this.resetloader = true
    const newPassword = this.passwordChangeForm.get("newPassword")?.value;
    const confirmPassword = this.passwordChangeForm.get("confirmPasssword")?.value;
    const payload = {
      userId: this.userId,
      newPassword: newPassword
    }
    this.Usersettingservice.resetPassword(newPassword).subscribe((resp:any) =>{
      this.resetloader = false;
      if(resp.responseCodeJson.code == 200){
        this.dialogRef.close()
        this.notificationService.addNotification(
          'Password Changed successfully',
          'success',
          NotificationEnum.SUCCESS
        );
        this.userInfoService.activitycallMethod();
      } else{
        this.notificationService.addNotification(
          resp.responseCodeJson.message,
          'success',
          NotificationEnum.SUCCESS
        );

      }

    })



    
  }
  isFormValid(): boolean {
    return this.passwordChangeForm.valid && !this.mismatch;
}


  // Method to toggle password visibility
  togglePasswordVisibility(field: string) {
    if (field === 'newPassword') {
      this.newPasswordVisible = !this.newPasswordVisible;
      this.eyeIconColorNewPassword = this.newPasswordVisible ? '' : '#334bfa';
    } else if (field === 'confirmPasssword') {
      this.confirmPasswordVisible = !this.confirmPasswordVisible;
      this.eyeIconColorConfirmPassword = this.confirmPasswordVisible ? 'primary' : 'accent';
    }
  }
}
