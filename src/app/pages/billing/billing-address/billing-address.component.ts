import { ChangeDetectorRef, Component, Inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { StripeCardNumberComponent, StripeService } from 'ngx-stripe';
import { PaymentService } from 'src/app/service/payment.service';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { SaveCouponComponent } from '../../update-profile/save-coupon/save-coupon.component';
import { NotificationService } from 'src/app/service/notification.service';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';
import { phoneNumberValidator } from './phone-number.validator';
import { RedirectionDetialsComponent } from '../redirection-detials/redirection-detials.component';
import { CardDetailsComponent } from '../card-details/card-details.component';
import { NotificationEnum } from 'src/app/model/notification-enum';
import { StripeCardComponent, StripeService } from 'ngx-stripe';
import { CommunicationService } from 'src/app/service/communication.service';
import { UserControllerService } from 'src/app/service/user-controller.service';
import {
  StripeCardElementOptions,
  StripeElementsOptions,
  PaymentIntent,
} from '@stripe/stripe-js';
import { F } from '@angular/cdk/keycodes';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-billing-address',
  templateUrl: './billing-address.component.html',
  styleUrls: ['./billing-address.component.scss']
})
export class BillingAddressComponent implements OnInit {
  cardForm: FormGroup;
  countriesList: any;
  @ViewChild(StripeCardComponent)
  card!: StripeCardComponent;

  cardOptions: StripeCardElementOptions = {
    style: {
      base: {
        iconColor: '#666EE8',
        color: '#31325F',
        fontWeight: '300',
        fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
        fontSize: '15px',
        '::placeholder': {
          color: '#CFD7E0'
        },
      }
    },
  };

  elementsOptions: StripeElementsOptions = {
    locale: 'en',

  };


  data: any;
  errorMsg: any;
  tokenId: any;
  cardId: any;
  brand: any;
  cvc_check: any;
  exp_Month: any;
  exp_Year: any;
  funding: any;
  last4Digit: any;
  zipCode: any;
  clientIp: any;
  paymentStatus: any;
  payingLoader: any;
  getDetailsLoader: any = false;
  customerId: any
  clientSecret: any;
  teamLength: any;
  // coupOnvariables
  discountPercentage: any;
  coupOnName: any;
  // amounnt to be detected
  Amount: any;
  hidecardDetails: any = false;
  paymentloader: any = false;
  planId: any;
  couponapplied: any = false;
  returnUrl:any;


  constructor(
    private fb: FormBuilder,
    private stripeService: StripeService,
    private billingService: PaymentService,
    private communicationService: CommunicationService,
    private userService: UserControllerService,
    private dialog: MatDialog,
    private router: Router,
    private cdr: ChangeDetectorRef, // Inject ChangeDetectorRef,
    private notificationService: NotificationService,
    public dialogref: MatDialogRef<BillingAddressComponent>,
    @Inject(MAT_DIALOG_DATA) public plandetails: any,
    private loginWorkflow: LoginWorkflowService,
  ) {
    this.cardForm = this.fb.group({
      FullName: ['', [Validators.required]],
      cardNumber: [''],
      Address1: ['', [Validators.required]],
      Address2: [''],
      city: ['', [Validators.required]],
      country: ['India', [Validators.required]],
      coupOnCode: ['']

    });
  }

  ngOnInit(): void {
    this.countriesList = this.billingService.countries;
    this.returnUrl = localStorage.getItem('returnUrl') || '';
    console.log( this.plandetails)

    this.Amount = this.plandetails.plandetailsObject.planAmount
    this.planId = this.plandetails.plandetailsObject.planId;
    this.returnUrl = localStorage.getItem('returnUrl') || '';
    // this.openCoupon()

    this.getCardDetails();
    this.getTeamList();

  }




  openCoupon() {
    let planDetails = {
      totalAmount: this.Amount,
      planId: this.planId,
      openBillingAddress: false,
      couponname: this.cardForm.get('coupOnCode')?.value

    }
    const dialog = this.dialog.open(SaveCouponComponent, {
      backdropClass: 'backdrop-background',
      disableClose: false,
      data: planDetails
    });
    dialog.afterClosed().subscribe((res: any) => {
      if (res) {
        console.log(res)
        this.coupOnName = res.couponName;
        this.couponapplied = true;
        this.discountPercentage = res.discount;
        this.getCardDetails()
        this.checkForCoupOn()
        if (environment.validCoupons.includes(this.coupOnName?.toLowerCase()) && this.discountPercentage == '100%') {
          this.hidecardDetails = true;
          this.next()
    
        } else{
          this.checkForCoupOn()

        }


      }

      this.getCardDetails()

    })
  }

  checkForCoupOn() {
    this.getDetailsLoader=false
    if (environment.validCoupons.includes(this.coupOnName?.toLowerCase()) && this.discountPercentage == '100%') {
      this.hidecardDetails = true;

    } else {
      if (this.coupOnName?.toLowerCase() == 'alr90d') {
        this.hidecardDetails = false;
        console.log('executed',this.coupOnName)

        console.log('this.card-details',this.getDetailsLoader)
        this.Amount = 1
      } else {
        this.Amount = this.Amount * this.teamLength

      }
      this.hidecardDetails = false

    }

  }

  onSubmit(): void {
    if (this.cardForm.invalid) {
        Object.values(this.cardForm.controls).forEach(control => {
            control.markAsTouched();
        });
    } else {
        const couponControl = this.cardForm.get('coupOnCode');
        if (!this.couponapplied && couponControl && couponControl.value) {
            this.applycoupon();
        }
        this.SaveBillingInfo();
    }
}


  applycoupon() {
    let data = {
      couponName: this.cardForm.get('coupOnCode')?.value,
      planId: this.planId,
    }
    this.billingService.saveCoupon(data).subscribe((res: any) => { })
  }
  // step-1
  // saving billing info

  SaveBillingInfo() {
    this.paymentloader = true;
    this.paymentStatus = "saving Info"

    let countryCode = ''
    for (let eachCountry of this.countriesList) {
      if (eachCountry.name == this.cardForm.value.country) {
        countryCode = eachCountry.code
      }
    }

    const PayloadToSend = {
      firstName: this.cardForm.value.FullName,
      lastName: "",
      transactionId: '',
      address: this.cardForm.value.Address1,
      addressLine2: this.cardForm.value.Address2,
      countryCode: countryCode,
      postalCode: '',
      city: this.cardForm.value.city,
      country: this.cardForm.value.country,
      state: "",
      phoneNumber: ''
    }
    this.billingService.saveBilling(PayloadToSend).subscribe((res: any) => {
      if (res.responseCodeJson.code == 200) {
        const objectDetails = res.object;
        this.customerId = objectDetails.customerId
        if (this.hidecardDetails == false) {
          this.IntialisethePayment(this.customerId)


        } else {
          this.next()
        }
      }

    },  (error) => {
      this.handleBillingError(error)
    })

  }

  // step:2
  // processing the payment

  IntialisethePayment(customerId: any) {
    if (this.customerId) {
      this.createToken()
    }

  }



  createToken(): void {
    this.paymentStatus = "Processing Payment"
    this.stripeService
      .createToken(this.card.element, { name: this.cardForm.get('FullName')?.value })
      .subscribe((response: any) => {
        if (response.token) {
          // Use the token      
          this.errorMsg = '';
          this.tokenId = response.token.id;
          this.cardId = response.token.card.id;
          this.brand = response.token.card.brand;
          this.cvc_check = response.token.card.cvc_check;
          this.exp_Month = response.token.card.exp_month;
          this.exp_Year = response.token.card.exp_year;
          this.funding = response.token.card.funding;
          this.last4Digit = response.token.card.last4;
          this.zipCode = response.token.card.address_zip;
          this.clientIp = response.token.client_ip;
          this.savecardDetails()


        }
        else if (response.error) {
          this.paymentStatus = '';
          this.paymentloader = false;
          this.payingLoader = false;
          this.errorMsg = response.error.message || '';
        }

      });
  }

  // step:3
  // saving card details

  savecardDetails() {

    this.paymentStatus = 'saving Card Details'
    const payload = {
      transactionAmount: '$' + this.Amount,  //this.Amount
      noOfUsers: this.teamLength,
      couponId: "",
      couponName: this.coupOnName,
      planId: this.planId,
      brand: this.brand,
      cvc_Check: this.cvc_check,
      exp_Month: this.exp_Month,
      exp_Year: this.exp_Year,
      funding: this.funding,
      cardId: this.cardId,
      last4Digit: this.last4Digit,
      clientIp: this.clientIp,
      tokenId: this.tokenId,
      customerId: this.customerId
    }

    this.billingService.saveBillingCardDetails(payload).subscribe((res: any) => {
      if (res.code == 200) {
        this.createPaymentIntent()
      }

    },  (error) => {
      this.handleBillingError(error)
    })

  }
  // step:4
  // creating Payment Intent


  createPaymentIntent() {
    this.paymentStatus = 'creating Payment Intent'


    let data = {
      amount:this.Amount ,  //this.Amount
      customerId: this.customerId
    }

    this.billingService.createPaymentIntent(data).subscribe((resp: any) => {

      this.clientSecret = resp.object;
      this.confirmingCardPayment()

    },  (error) => {
      this.handleBillingError(error)
    })
  }


  // step:5
  // confirming card payment


  confirmingCardPayment() {
    this.paymentStatus = 'confirming Card Payment';
    const confirmIntentPayload = {
      status: 0,
      statusMessage: "",
      paymentMethodId: "",
      couponName: this.coupOnName ? this.coupOnName : '',
      planId: this.planId,
      transactionAmount: '$' + this.Amount,
      customerId: this.customerId,
      noOfUsers: this.teamLength,
    }

    this.stripeService.confirmCardPayment(this.clientSecret, {
      payment_method: {
        card: this.card.element,
        billing_details: {
          name: this.cardForm.value.FullName,
        },
      },
    }).subscribe(
      (res: any) => {
        if (res.paymentIntent && res.paymentIntent.status === "succeeded") {
          this.errorMsg = '';
          this.paymentStatus = 'Payment In Progress';
          confirmIntentPayload.status = 1;
          confirmIntentPayload.statusMessage = res.paymentIntent.status;
          confirmIntentPayload.paymentMethodId = res.paymentIntent.payment_method;
          this.notificationService.addNotification(
            'Your payment has been successfully processed, thank you for your subscription!',
            'success',
            NotificationEnum.SUCCESS
          );


        } else if (res.error) {
          confirmIntentPayload.status = 2
          confirmIntentPayload.statusMessage = res.error.message;
          this.paymentStatus = ''
          this.errorMsg = res.error.message

          this.notificationService.addNotification(
            res.error.message,
            'error',
            NotificationEnum.DANGER
          );

        }
        this.confirmIntent(confirmIntentPayload);
      },
      (error: any) => {
        console.error('Error occurred:', error);
        confirmIntentPayload.status = 2;
        confirmIntentPayload.statusMessage = 'Error'


        this.confirmIntent(confirmIntentPayload);

      }
    );
  }

  confirmIntent(payload: any) {
    this.billingService.confirmIntent(payload).subscribe((res: any) => {
      this.paymentloader = false;
      if (res.code == 200) {
        this.paymentStatus = 'Payment Done'
        this.next()
      } else {
        this.dialogref.close()

      }
      // this.rediectToChkCredential()
    },  (error) => {
      this.handleBillingError(error)
    })
  }


  next() {
    this.dialogref.close(true)
  }





  getCardDetails(): void {
    this.getDetailsLoader = true
    this.billingService.retrivebillingAddress().subscribe((resp: any) => {
      
      this.getDetailsLoader = false
      // this.retriveCoupon()

      if (resp.responseCodeJson.code == 200) {
        const userobject = resp.object;

        if (userobject) {
          this.cardForm.patchValue({
            FullName: userobject?.firstName,
            Address1: userobject?.address,
            Address2: userobject?.addressLine2,
            city: userobject?.city,
            coupOnCode: userobject?.couponName,
            country: userobject?.country

          });
          // this.coupOnName = userobject?.couponName

        }






        // Manually trigger change detection after patching values
        this.cdr.detectChanges();
      } else {
        this.openCoupon();
      }
    });
  }

  retriveCoupon() {
    this.billingService.retriveCoupon().subscribe((res: any) => {
      this.getDetailsLoader = false;
      if (res.responseCodeJson.code == 200) {
        this.coupOnName = res.object
        this.cardForm.patchValue({
          coupOnCode: res.object
        });
        if (environment.validCoupons.includes(this.coupOnName?.toLowerCase())) {
          this.discountPercentage = '100%'
          this.hidecardDetails = true;
        } else{
        this.cardForm.get('coupOnCode')?.setValue('')

          this.hidecardDetails = false;
        }
        this.checkForCoupOn()

      } else{
        this.cardForm.get('coupOnCode')?.setValue('')
        this.hidecardDetails = false;
      }
    })

  }

  getTeamList() {
    this.userService.getUserData().subscribe((resp: any) => {
     
      if (resp.responseCodeJson.code === 200) {
        this.teamLength = resp.list.length
        this.checkForCoupOn()
      }
    })

  }

  close() {
    this.dialogref.close()

  }

   handleBillingError(message: string) {
    console.log("Executed")
    this.paymentloader = false;
    this.notificationService.addNotification(
      'Something went wrong. Please raise a support request.',
      'error',
      NotificationEnum.DANGER
    );
  }






}
