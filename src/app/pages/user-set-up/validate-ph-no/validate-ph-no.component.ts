import { Component, ElementRef, OnInit, QueryList, ViewChildren } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CountryISO, SearchCountryField } from 'ngx-intl-tel-input'; // Import necessary types from ngx-intl-tel-input
import { interval, Subscription, take } from 'rxjs';
import { NotificationEnum } from 'src/app/model/notification-enum';
import { AuthService } from 'src/app/service/auth.service';
import { CommunicationService } from 'src/app/service/communication.service';
import { NotificationService } from 'src/app/service/notification.service';
import { PhNoValidationService } from 'src/app/service/ph-no-validation.service';
import { UserSetupNotificationService } from 'src/app/service/user-setup-notification.service';

@Component({
  selector: 'app-validate-ph-no',
  templateUrl: './validate-ph-no.component.html',
  styleUrls: ['./validate-ph-no.component.scss']
})
export class ValidatePhNoComponent implements OnInit {
  @ViewChildren('otp0, otp1, otp2, otp3, otp4, otp5') otpInputs: QueryList<ElementRef> | any;
  showotpBlock: boolean = false;
  phonenumberBolck: boolean = true;
  separateDialCode:any = true;
  userPermission: any;
  loader:any=false;
  timeLeft: number = 30;
  verifiedPhNumber:any;
  getotpLoader: any = false;
  verifyOtpLoader: any = false;
  resendLoader: any = false;
  phoneForm: FormGroup;
  InvalidOtpMSG:any = false;
  showVerifiedPhonenumber:any=false;
  otp: any = {
    digit1: '',
    digit2: '',
    digit3: '',
    digit4: '',
    digit5: '',
    digit6: ''
  };
  SearchCountryField = SearchCountryField;
  CountryISO = CountryISO;
  preferredCountries: CountryISO[] = [
    CountryISO.UnitedStates,
    CountryISO.UnitedKingdom
  ];
  private timerSubscription: Subscription | any;

  constructor(
    private fb: FormBuilder,
    private communicationService: CommunicationService,
    private router: Router,
    private phonenumbeValidationService: PhNoValidationService,
    private notificationService: UserSetupNotificationService,
    private authService:AuthService

  ) {
    this.phoneForm = this.fb.group({
      phone: [null, [Validators.required]]
    });
  }

  ngOnInit(): void {
    // this.phoneForm.patchValue({
    //   phone: '+4781549300'
    // })
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    this.userPermission = JSON.parse(localStorage.getItem('usrCompObj') || '{}').role;
    this.getVerifiedPhonenumber(token)


  }


  getVerifiedPhonenumber(token:any){
    this.loader=true
    this.authService.validateUser(token).subscribe((res:any) =>{
      this.loader=false;
      if(res.responseCodeJson.code ==200){
        this.verifiedPhNumber = res.object.phoneNumber ;
       if(this.verifiedPhNumber ==0){
        this.phonenumberBolck = true
       } else{
        this.phonenumberBolck = false;
      

       }

        
      }
    })
  }

  ngOnDestroy(): void {
    if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
    }
  }

  startTimer(): void {
    this.timeLeft = 30; // Reset timeLeft to 10
    this.timerSubscription = interval(1000).pipe(take(this.timeLeft)).subscribe(
      () => this.timeLeft--,
      () => { },
      () => {
        this.timeLeft = 0; // Ensure timeLeft is 0 when the timer completes
      }
    );
  }

  onInput(event: any, index: number): void {
    const input = event.target as HTMLInputElement;
    const nextInput = this.otpInputs.toArray()[index + 1];
    const prevInput = this.otpInputs.toArray()[index - 1];

    if (event.inputType === 'deleteContentBackward' && !input.value && prevInput) {
      prevInput.nativeElement.focus();
    } else if (input.value && nextInput) {
      nextInput.nativeElement.focus();
    }
  }

  onSubmit(): void {

    if (this.phoneForm.valid) {
      this.getotpLoader = true;

      const encodedPhoneNumber = encodeURIComponent(this.phoneForm.value.phone.e164Number);
      this.generateOTP(encodedPhoneNumber)
    } else {
      // Handle the case where the form is not valid
    }
  }

  generateOTP(encodedPhoneNumber: any) {
    this.InvalidOtpMSG = false;
    this.phonenumbeValidationService.GenerateOtp(encodedPhoneNumber).subscribe(
      (res: any) => {
        this.getotpLoader = false;
        this.resendLoader = false;
        if (res.code == 200) {
          this.showotpBlock = true;
          this.phonenumberBolck = false;
          this.startTimer();
          this.notificationService.addNotification(
            'OTP has been sent',
            'success',
            NotificationEnum.SUCCESS
          );
        }
      },
      (error: any) => {
        this.getotpLoader = false;
        this.resendLoader = false;
        this.notificationService.addNotification(
          'Something went wrong. Please try again later.',
          'error',
          NotificationEnum.WARNING
        );
      }
    );
  }
  


  isOtpValid(): boolean {
    return Object.values(this.otp).every((digit: any) => digit.length != '');
  }

  resendOtp(): void {
    this.resendLoader = true;
    this.timeLeft = 30;
    this.startTimer();
  
    // Reset OTP fields
    this.otp = {
      digit1: '',
      digit2: '',
      digit3: '',
      digit4: '',
      digit5: '',
      digit6: ''
    };
  
    // Optional: Refocus the first OTP input
    const firstOtpInput = this.otpInputs.first;
    if (firstOtpInput) {
      firstOtpInput.nativeElement.focus();
    }
  
    // Resend the OTP
    const encodedPhoneNumber = encodeURIComponent(this.phoneForm.value.phone.e164Number);
    this.generateOTP(encodedPhoneNumber);
  }
  

  verify() {
    this.verifyOtpLoader = true;
    const encodedPhoneNumber = encodeURIComponent(this.phoneForm.value.phone.e164Number);
    const otpCode = `${this.otp.digit1}${this.otp.digit2}${this.otp.digit3}${this.otp.digit4}${this.otp.digit5}${this.otp.digit6}`;
    this.phonenumbeValidationService.verifyOtp(encodedPhoneNumber, otpCode).subscribe((res: any) => {
    this.verifyOtpLoader = false;
      if (res.code == 200) {
        this.notificationService.addNotification(
          'Phone number is verified success fully',
          'success',
          NotificationEnum.SUCCESS
        );
        this.InvalidOtpMSG = false;
        this.communicationService.callingDataFromUserSetupSideBar(3)
        this.router.navigateByUrl('/user-setup/select-plan')

      } else{
        this.notificationService.addNotification(
          'Invalid OTP',
          'Danger',
          NotificationEnum.DANGER
        );
        this.InvalidOtpMSG = true
      }
    })


  }

  backTophoneNumber(): void {
    this.phonenumberBolck = true;
    this.showotpBlock = false;
    this.verifiedPhNumber=0
    if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
    }
    this.timeLeft = 10; // Reset timeLeft
  }


  // skip(){
  //   this.communicationService.callingDataFromUserSetupSideBar(3)
  //   this.router.navigateByUrl('/user-setup/select-plan')


  // }
}
