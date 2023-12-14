import { ChangeDetectorRef, Component, Inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { StripeCardNumberComponent, StripeService } from 'ngx-stripe';
import { PaymentService } from 'src/app/service/payment.service';
import {
  StripeCardElementOptions,
  StripeElementsOptions,
  PaymentIntent,
} from '@stripe/stripe-js';
import { switchMap } from 'rxjs/operators';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SaveCouponComponent } from '../../update-profile/save-coupon/save-coupon.component';
import { StripeService, StripeCardComponent } from 'ngx-stripe';
import { NotificationService } from 'src/app/service/notification.service';
import { NotificationEnum } from 'src/app/model/notification-enum';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';
import { phoneNumberValidator } from './phone-number.validator';
@Component({
  selector: 'app-billing-address',
  templateUrl: './billing-address.component.html',
  styleUrls: ['./billing-address.component.scss']
})
export class BillingAddressComponent implements OnInit {
  returnUrl: string = '';
  selectedCountry: string = '';
  num: number = 0;
  planId: string = '';
  countries = ['Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Antigua and Barbuda', 'Argentina', 'Armenia',
    'Australia', 'Austria', 'Azerbaijan', 'The Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium',
    'Belize', 'Benin', 'Bhutan', 'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei', 'Bulgaria',
    'Burkina Faso', 'Burundi', 'Cabo Verde', 'Cambodia', 'Cameroon', 'Canada', 'Central African Republic', 'Chad',
    'Chile', 'China', 'Colombia', 'Comoros', 'Croatia', 'Cuba', 'Cyprus', 'Czech Republic', 'Denmark', 'Djibouti',
    'Dominica', 'Dominican Republic', 'Ecuador', 'Egypt', 'El Salvador', 'Equatorial Guinea', 'Eritrea', 'Estonia',
    'Eswatini', 'Ethiopia', 'Fiji', 'Finland', 'France', 'Gabon', 'The Gambia', 'Georgia', 'Germany', 'Ghana', 'Greece',
    'Grenada', 'Guatemala', 'Guinea', 'Guinea-Bissau', 'Guyana', 'Haiti', 'Honduras', 'Hungary', 'Iceland', 'India',
    'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel', 'Italy', 'Jamaica', 'Japan', 'Jordan', 'Kazakhstan', 'Kenya',
    'Kiribati', 'North Korea', 'South Korea', 'Kosovo', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon', 'Lesotho',
    'Liberia', 'Libya', 'Liechtenstein', 'Lithuania', 'Luxembourg', 'Madagascar', 'Malawi', 'Malaysia', 'Maldives',
    'Mali', 'Malta', 'Marshall Islands', 'Mauritania', 'Mauritius', 'Mexico', 'Monaco', 'Mongolia', 'Montenegro',
    'Morocco', 'Mozambique', 'Myanmar (Burma)', 'Namibia', 'Nauru', 'Nepal', 'Netherlands', 'New Zealand',
    'Nicaragua', 'Niger', 'Nigeria', 'North Macedonia', 'Norway', 'Oman', 'Pakistan', 'Palau', 'Panama',
    'Papua New Guinea', 'Paraguay', 'Peru', 'Philippines', 'Poland', 'Portugal', 'Qatar', 'Romania', 'Russia',
    'Rwanda', 'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines', 'Samoa', 'San Marino',
    'Sao Tome and Principe', 'Saudi Arabia', 'Senegal', 'Serbia', 'Seychelles', 'Sierra Leone', 'Singapore',
    'Slovakia', 'Slovenia', 'Solomon Islands', 'Somalia', 'South Africa', 'Spain', 'Sri Lanka', 'Sudan', 'Sudan',
    'Suriname', 'Sweden', 'Switzerland', 'Syria', 'Taiwan', 'Tajikistan', 'Tanzania', 'Thailand', 'Togo', 'Tonga',
    'Trinidad and Tobago', 'Tunisia', 'Turkey', 'Turkmenistan', 'Tuvalu', 'Uganda', 'Ukraine',
    'United Arab Emirates', 'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan', 'Vanuatu', 'Vatican City',
    'Venezuela', 'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe'
  ]

  formControl = this.fb.group({
    companyName: ['', Validators.required],
    addressLine1: ['', Validators.required],
    addressLine2: ['', Validators.required],
    city: ['', Validators.required],
    // zipCode: ['', Validators.required],
    // phoneNumber: ['', Validators.required, Validators.pattern("^[0-9]*$"), Validators.minLength(10), Validators.maxLength(10)],
    phoneNumber: ['', [Validators.required, phoneNumberValidator()]],
    country: ['', Validators.required]
  });
  customerId: string = '';
  //for stripe
  @ViewChild(StripeCardComponent)
  card!: StripeCardComponent;
  cardOptions: StripeCardElementOptions = {
    style: {
      base: {
        iconColor: '#666EE8',
        color: '#31325F',
        fontWeight: '300',
        fontFamily: '"Helvetica Neue", Helvetica, sans-serif',

        fontSize: '18px',
        '::placeholder': {
          color: '#CFD7E0'
        },

      }
    }
  };

  elementsOptions: StripeElementsOptions = {
    locale: 'en'
  };


  //stripe without ngx
  paymentForm: FormGroup = this.fb.group({
    cardNumber: ['', [Validators.required]],
    mm: ['', [Validators.required]],
    cvv: ['', [Validators.required]],
    yy: ['']
  });
  tokenId: string = '';
  cardId: string = '';
  brand: string = '';
  cvc_check: string = '';
  exp_Month: number = 0;
  exp_Year: number = 0;
  funding: string = '';
  last4Digit: string = '';
  clientIp: string = '';
  errorMsg: string = "";
  clientSecret: string = "";
  //ngx end

  //variable to check disable btn
  cardNumber: string = '';
  month: string = '';
  year: string = '';
  cvv: string = '';
  companyName: string = '';
  addressLine1: string = '';
  city: string = '';
  zipCode: string = '';
  phoneNumber: string = '';
  // country:string = ''
  isDisabled: boolean = true;
  isPaymentDone: boolean = false;


  // for payment 
  stripeTest!: FormGroup;
  // payment end 

  constructor(
    private fb: FormBuilder,
    private paymentService: PaymentService,
    private stripeService: StripeService,
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
    public dialogRef: MatDialogRef<BillingAddressComponent>,
    public dialogRefCoupon: MatDialogRef<SaveCouponComponent>,
    private cd: ChangeDetectorRef,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private httpClient: HttpClient,
    private notificationService: NotificationService,
    private loginWorkflow : LoginWorkflowService,
  ) { }

  ngOnInit(): void {
    this.selectedCountry = this.countries[72];
    const url = this.route.snapshot.queryParamMap.get('returnto');
    // this.returnUrl = url || '';
    this.returnUrl = localStorage.getItem('returnUrl') || '';
    // console.log('return url in billing address: ',this.returnUrl);
    // console.log('final amount in billingAddressComp: ', this.data);

   
    this.planId = localStorage.getItem('planId') || '';
    // console.log('planId in billing address comp: ', this.planId);

  }



  //for stripe
  createToken(): void {
    this.isPaymentDone = true;
    const name = 'Alore';
    this.stripeService
      .createToken(this.card.element, { name })
      .subscribe((response: any) => {
        // console.log('response in createToken: ',response);
        if (response.token) {
          // Use the token          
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


          this.saveBillingDetails();
        }
        else if (response.error) {

          this.errorMsg = response.error.message || '';
        }

      });
  }




  saveBillingDetails() {   
    this.paymentService.saveBilling({
      firstName: this.formControl.value.companyName,
      lastName: "",
      email: "",
      transactionId: "",
      address: this.formControl.value.addressLine1,
      countryCode: "",     
      postalCode: this.zipCode,
      phoneNumber: this.formControl.value.phoneNumber,
      city: this.formControl.value.city,
      country: this.formControl.value.country,
      state: "",
      tokenId: this.tokenId,
      cardId: this.cardId,
      brand: this.brand,
      cvc_check: this.cvc_check,
      exp_Month: this.exp_Month,
      exp_Year: this.exp_Year,
      funding: this.funding,
      last4Digit: this.last4Digit,
      clientIp: this.clientIp,
      couponName: localStorage.getItem('couponName'),
      planId: this.planId,
      transactionAmount: this.data.toString()
    }).subscribe((resp: any) => {
      // debugger;
      // console.log('response in saveBilling: ', resp);
      // console.log('response in saveBilling: ',resp,"    errorMsg: ",this.errorMsg);
      this.customerId = resp.object.customerId;
      // console.log('customerId: ', this.customerId);
      if (resp.code == 200 && this.errorMsg == "") {
        this.rediectToChkCredential();
      }
    }) 
    this.createPaymentIntent();
  }



  rediectToChkCredential() {  
    // console.log('couponName in localStorage: ',localStorage.getItem('couponName in saveCoupon:'));
    // if(localStorage.getItem('couponName in saveCoupon:') == 'DFY2023'){
    //   window.location.reload();
    // } 

    // for campaign and blaze 
    // localStorage.setItem('skipBilling','true');
    // const host = this.route.snapshot.queryParamMap.get('returnto'); 
    // if(localStorage.getItem('skipBilling') == 'true' && host){
    //   localStorage.clear();
    // setTimeout( () => {
    //   const token =  JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    //   const host = this.route.snapshot.queryParamMap.get('returnto') || '';
    //   console.log(host)
    //   const url = 'https://'+host+'/chk-credentials/1/1/1?token=' + token       
    //   document.location.href = url 
    // }, 5000);
    // }
    //for campaign and blaze end


    
    // this.returnUrl = 'campaign.alore.io';
    if(this.returnUrl == 'campaign.alore.io' || this.returnUrl == 'blaze.alore.io'){
      const verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '');
      // console.log('verifyStatus in billing address: ',verifyStatus);
      this.loginWorkflow.validateUser(
        btoa(verifyStatus?.access_token),
        this.returnUrl
      )
    }
    else if(this.returnUrl == ''){
      window.location.reload();
    }
    else{
      return;
    }

    // for upgradePlan      
    // if (localStorage.getItem('responseAccessToken')) {
    //   console.log('responseAccessToken: ', localStorage.getItem('responseAccessToken'));
    //   const verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '');
    //   console.log('verifyStatus in billing address: ', verifyStatus);
    //   this.loginWorkflow.validateUser(
    //     btoa(verifyStatus?.access_token),
    //     this.returnUrl
    //   )
    // }
    //for upgragePlan end
    // this.dialogRef.close(); 

    // window.location.reload();

  }

  filledOrNot(event: any) {
    if (this.companyName && this.addressLine1 && this.city) {
      // console.log(this.formControl.value.cardNumber);
      // console.log('typing')
      this.isDisabled = false; 
    }
  }

  sendTokenToServer() {
    let data = {
      cardToken: this.tokenId,
      customerId: this.customerId
    }
    this.paymentService.saveCard(data).subscribe((resp: any) => {
      // console.log('response in saveCard from billing comp: ', resp);
  
    })  
  }




  createPaymentIntent() {
    this.data = this.data > 1 ? this.data : 1
    let data = {
      amount: this.data,
      card: this.card.element
    }
    this.paymentService.createPaymentIntent(data).subscribe((resp: any) => {
      // console.log('response in createPaymentIntent: ', resp);
      // console.log('response object in createPaymentIntent: ', JSON.parse(resp.object));
      let piObj = JSON.parse(resp.object)
      // console.log('client secret in createPaymentIntent: ', piObj.client_secret);
      this.clientSecret = piObj.client_secret;
      this.pay();
    }) 
  }

 
  pay() {
    setTimeout(() => {
      this.sendTokenToServer();
    }, 1000) 
    this.stripeService.confirmCardPayment(this.clientSecret, {
      payment_method: {
        card: this.card.element,
        billing_details: {        
          name: this.formControl.value.companyName
        },
      },
    }).subscribe((res: any) => {    
      // console.log('res in payment: ', res);
      if (res.paymentIntent.status == "succeeded") {
        this.notificationService.addNotification(
          res.status,
          'Your payment has been successfully processed, thank you for your order!',
          NotificationEnum.SUCCESS
        );
      }
      this.isPaymentDone = false;
      this.dialogRef.close();
      window.location.reload();
    })


    setTimeout(()=>{
      if(this.returnUrl == 'campaign.alore.io' || this.returnUrl == 'blaze.alore.io'){
        const verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '');
        // console.log('verifyStatus in billing address: ',verifyStatus);
        this.loginWorkflow.validateUser(
          btoa(verifyStatus?.access_token),
          this.returnUrl
        )
      }
    },2000)
   
  }


    //only number will be add
    keyPress(event: any) {
      const pattern = /[0-9\+\-\ ]/;
      let inputChar = String.fromCharCode(event.charCode);
      if (event.keyCode != 8 && !pattern.test(inputChar)) {
        event.preventDefault();
      }
    }
    //only number will be add end

}
