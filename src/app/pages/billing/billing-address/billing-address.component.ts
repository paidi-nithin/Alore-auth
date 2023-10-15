import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { StripeCardNumberComponent, StripeService } from 'ngx-stripe';
import { PaymentService } from 'src/app/service/payment.service';
import {
  StripeCardElementOptions,
  StripeElementsOptions,
  PaymentIntent,
} from '@stripe/stripe-js';
import { switchMap } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialogRef } from '@angular/material/dialog';
import { SaveCouponComponent } from '../../update-profile/save-coupon/save-coupon.component';
import { StripeService, StripeCardComponent } from 'ngx-stripe';
@Component({
  selector: 'app-billing-address',
  templateUrl: './billing-address.component.html',
  styleUrls: ['./billing-address.component.scss']
})
export class BillingAddressComponent implements OnInit {
  returnUrl: string = '';
  selectedCountry:string = '';
  num:number = 0;
  countries = ['Afghanistan','Albania','Algeria','Andorra','Angola','Antigua and Barbuda','Argentina','Armenia',
              'Australia','Austria','Azerbaijan','The Bahamas','Bahrain','Bangladesh','Barbados','Belarus','Belgium',
              'Belize','Benin','Bhutan','Bolivia','Bosnia and Herzegovina','Botswana','Brazil','Brunei','Bulgaria',
              'Burkina Faso','Burundi','Cabo Verde','Cambodia','Cameroon','Canada','Central African Republic','Chad',
              'Chile','China','Colombia','Comoros','Croatia','Cuba','Cyprus','Czech Republic','Denmark','Djibouti',
              'Dominica','Dominican Republic','Ecuador','Egypt','El Salvador','Equatorial Guinea','Eritrea','Estonia',
              'Eswatini','Ethiopia','Fiji','Finland','France','Gabon','The Gambia','Georgia','Germany','Ghana','Greece',
              'Grenada','Guatemala','Guinea','Guinea-Bissau','Guyana','Haiti','Honduras','Hungary','Iceland','India',
              'Indonesia','Iran','Iraq','Ireland','Israel','Italy','Jamaica','Japan','Jordan','Kazakhstan','Kenya',
              'Kiribati','North Korea','South Korea','Kosovo','Kuwait','Kyrgyzstan','Laos','Latvia','Lebanon','Lesotho',
              'Liberia','Libya','Liechtenstein','Lithuania','Luxembourg','Madagascar','Malawi','Malaysia','Maldives',
              'Mali','Malta','Marshall Islands','Mauritania','Mauritius','Mexico','Monaco','Mongolia','Montenegro',
              'Morocco','Mozambique','Myanmar (Burma)','Namibia','Nauru','Nepal','Netherlands','New Zealand',
              'Nicaragua','Niger','Nigeria','North Macedonia','Norway','Oman','Pakistan','Palau','Panama',
              'Papua New Guinea','Paraguay','Peru','Philippines','Poland','Portugal','Qatar','Romania','Russia',
              'Rwanda','Saint Kitts and Nevis','Saint Lucia','Saint Vincent and the Grenadines','Samoa','San Marino',
              'Sao Tome and Principe','Saudi Arabia','Senegal','Serbia','Seychelles','Sierra Leone','Singapore',
              'Slovakia','Slovenia','Solomon Islands','Somalia','South Africa','Spain','Sri Lanka','Sudan','Sudan',
              'Suriname','Sweden','Switzerland','Syria','Taiwan','Tajikistan','Tanzania','Thailand','Togo','Tonga',
              'Trinidad and Tobago','Tunisia','Turkey','Turkmenistan','Tuvalu','Uganda','Ukraine',
              'United Arab Emirates','United Kingdom','United States','Uruguay','Uzbekistan','Vanuatu','Vatican City',
              'Venezuela','Vietnam','Yemen','Zambia','Zimbabwe'
              ]

  formControl = this.fb.group({
    companyName: ['', Validators.required],
    addressLine1: ['', Validators.required],
    addressLine2: ['', Validators.required],
    city: ['',Validators.required],
    // zipCode: ['', Validators.required],
    phoneNumber: ['', Validators.required, Validators.pattern("^[0-9]*$"), Validators.minLength(10), Validators.maxLength(10)],
    country: ['', Validators.required]
  });  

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
//   @ViewChild(StripeCardNumberComponent)
//   card!: StripeCardNumberComponent;

// public cardOptions: StripeCardElementOptions = {
//     style: {
//       base: {
//         fontWeight: 400,
//         fontFamily: 'Circular',
//         fontSize: '14px',
//         iconColor: '#666EE8',
//         color: '#002333',
//         '::placeholder': {
//           color: '#919191',
//         },
//       },
//     },
//   };

// public elementsOptions: StripeElementsOptions = {
//     locale: 'en',
//   };

// paymentForm: FormGroup = this.fb.group({
//       name: ['John', [Validators.required]],
//       email: ['john@gmail.com', [Validators.required]],
//       amount: [100, [Validators.required, Validators.pattern(/d+/)]],
//   });
  //stripe end

  //stripe without ngx
  paymentForm: FormGroup = this.fb.group({
      cardNumber: ['', [Validators.required]],
      mm: ['', [Validators.required]],
      cvv: ['', [Validators.required]],
      yy:['']
  });
  tokenId:string = '';
  cardId:string = '';
  brand:string = '';
  cvc_check:string = '';
  exp_Month:number = 0;
  exp_Year:number = 0;
  funding:string = '';
  last4Digit:string = '';
  clientIp:string = '';
  errorMsg:string ="";
 
  //ngx end

  //variable to check disable btn
  cardNumber:string='';
  month:string='';
  year:string = '';
  cvv:string = '';
  companyName:string = '';
  addressLine1:string = '';
  city:string = '';
  zipCode:string = '';
  phoneNumber:string = '';
  // country:string = ''
  isDisabled:boolean = true;
  
  constructor(
    private fb: FormBuilder,
    private paymentService: PaymentService,
    private stripeService: StripeService,
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
    public dialogRef: MatDialogRef<BillingAddressComponent>,
    public dialogRefCoupon: MatDialogRef<SaveCouponComponent>,
    private cd: ChangeDetectorRef
    ) { }

  ngOnInit(): void {
    this.selectedCountry  = this.countries[72];
    // console.log(this.selectedCountry);
    const url = this.route.snapshot.queryParamMap.get('returnto');
    this.returnUrl = url || '';
    // console.log('returnUrl: ',this.returnUrl);
    // console.log(this.isDisabled);
  }

  onSubmit(){
    // console.log(this.formControl.value);
    // console.log(this.formControl.value.companyName);
    // console.log(this.formControl.value.addressLine1);
    // console.log(this.formControl.value.addressLine2);
    // console.log(this.formControl.value.city);
    // console.log(this.formControl.value.country);
    // console.log(this.formControl.value.zipCode);
    this.paymentService.saveBilling({
      firstName: this.formControl.value.companyName,
      lastName: "",
      email: "",
      transactionId: "",
      address: this.formControl.value.addressLine1,
      countryCode: "",
      postalCode: this.formControl.value.zipCode,
      city: this.formControl.value.city,
      country: this.formControl.value.country,
      state: ""
    }).subscribe((resp:any)=>{
      // console.log('response in saveBilling: ',resp);
    })
  }
 
  //for stripe
  createToken(): void {
    const name = 'Alore';
    this.stripeService
      .createToken(this.card.element, { name })
      .subscribe((response:any) => {
        // console.log('response in createToken: ',response);
        if (response.token) {
          // Use the token          
          this.tokenId = response.token.id;
          // console.log('tokenId: ',response.token.id);          
          this.cardId = response.token.card.id;
          // console.log('cardId:',response.token.card.id);
          this.brand = response.token.card.brand;
          // console.log('brand: ',response.token.card.brand);
          this.cvc_check = response.token.card.cvc_check;
          // console.log('cvc: ',response.token.card.cvc_check);
          this.exp_Month = response.token.card.exp_month;
          // console.log('expMonth: ',response.token.card.exp_month);
          this.exp_Year = response.token.card.exp_year;
          // console.log('expYear: ',response.token.card.exp_year);
          this.funding = response.token.card.funding;
          // console.log('funding: ',response.token.card.funding);
          this.last4Digit = response.token.card.last4;
          // console.log('last4Digit: ',response.token.card.last4);
          this.zipCode = response.token.card.address_zip;
          // console.log('zipCode: ',response.token.card.address_zip);
          this.clientIp = response.token.client_ip;
          // console.log('clientIp: ',response.token.client_ip);
        // debugger;
        this.saveBillingDetails();
        } else if (response.error) {
          // Error creating the token
          // console.log(response.error.message);
          this.errorMsg = response.error.message || '';
          // this.rediectToChkCredential();
        }
        // this.rediectToChkCredential();
      });
  }
  // pay(): void {
  //   if (this.paymentForm.valid) {
  //     this.createPaymentIntent(this.paymentForm.get('amount')?.value)
  //       .pipe(
  //         switchMap((pi:any) =>
  //           this.stripeService.confirmCardPayment(pi.client_secret, {
  //             payment_method: {
  //               card: this.card.element,
  //               billing_details: {
  //                 name: this.paymentForm.get('name')?.value,
  //               },
  //             },
  //           })
  //         )
  //       )
  //       .subscribe((result:any) => {
  //         if (result.error) {
  //           // Show error to your customer (e.g., insufficient funds)
  //           console.log(result.error.message);
  //         } else {
  //           // The payment has been processed!
  //           if (result.paymentIntent.status === 'succeeded') {
  //             // Show a success message to your customer
  //           }
  //         }
  //       });
  //   } else {
  //     console.log(this.paymentForm);
  //   }
  // }

  // createPaymentIntent(amount: number): Observable<PaymentIntent> {
  //   return this.http.post<PaymentIntent>(
  //     `'https://campaign.alore.io:9092/create-payment-intent`,
  //     { amount }
  //   );
  // }
  //stripe end

  //stripe without ngx
   getCardToken() {
   console.log('clicked');
    (<any>window).Stripe.card.createToken({
      number:this.paymentForm.value.cardNumber,
      exp_month: this.paymentForm.value.mm,
      exp_year: this.paymentForm.value.yy,
      cvc: this.paymentForm.value.cvv
    },(status:number, response: any) =>{
      console.log("response.error:  ", response.error);
      if(response.error || !response.id){        
        this.errorMsg = response.error.message;
        this.cd.detectChanges();
      
      } else{
        this.tokenId = response.id;
        this.cardId = response.card.id;
        this.brand = response.card.brand;
        this.cvc_check = response.card.cvc_check;
        this.exp_Month = response.card.exp_month;
        this.exp_Year = response.card.exp_year;
        this.funding = response.card.funding;
        this.last4Digit = response.card.last4;
        this.clientIp = response.client_ip;
        this.isDisabled = false
        this.saveBillingDetails();
      }
    })

    
  }
  //stripe without ngx end

  saveBillingDetails(){
    // this.createToken();
    // setTimeout(()=>{
      this.paymentService.saveBilling({
        firstName: this.formControl.value.companyName,
        lastName: "",
        email: "",
        transactionId: "",
        address: this.formControl.value.addressLine1,
        countryCode: "",
        // postalCode: this.formControl.value.zipCode,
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
        couponName: localStorage.getItem('couponName')

      }).subscribe((resp:any)=>{
        // debugger;
        console.log('response in saveBilling: ',resp,"    errorMsg: ",this.errorMsg);
        if(resp.code == 200 && this.errorMsg ==""){
          this.rediectToChkCredential();
        }
      })
    // },0)
    
  }

  // rediectToChkCredential(){
  //   const token =  JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
  //   console.log(token)
  //   if (this.returnUrl) {
  //     // window.location.href = 'https://'+this.returnUrl
  //     setTimeout( () => {
  //       const url = 'https://'+this.returnUrl+'/chk-credentials/1/1/1?token=' + token
  //       console.log(url)
  //       document.location.href = url
  //     }, 500);
  //   } else {
  //     this.router.navigateByUrl('dashboard')
  //   }

  //   this.dialogRef.close();
  //   // this.dialogRefCoupon.close();
  // }

  rediectToChkCredential(){    
      // this.router.navigateByUrl('dashboard'); 
      // this.router.navigateByUrl(''); 
      this.dialogRef.close();
    // this.dialogRefCoupon.close();
  }
  
  filledOrNot(event:any){
    // this.createToken();
    // console.log(event.target.value);
    // console.log('cardNumber: ',this.cardNumber);
    // console.log('cardNumber: ',this.cardNumber);
    // console.log('month: ',this.month);
    // console.log('year: ',this.year);
    // console.log('cvv: ',this.cvv);
    // console.log('companyName: ',this.companyName);
    // console.log('addressLine1: ',this.addressLine1);
    // console.log('citY: ',this.city);
    // console.log('zipCode: ',this.phoneNumber);
    
 
    // if(this.cardNumber && this.month && this.year && this.cvv && this.companyName && this.addressLine1
    //   && this.city)
      if(this.companyName && this.addressLine1 && this.city){
      // console.log(this.formControl.value.cardNumber);
      console.log('typing')
      this.isDisabled = false;
    }
  }
 
}
