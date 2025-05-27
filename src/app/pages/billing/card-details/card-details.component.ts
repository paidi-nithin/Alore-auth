import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { StripeCardComponent, StripeService } from 'ngx-stripe';
import {
  StripeCardElementOptions,
  StripeElementsOptions,
  PaymentIntent,
} from '@stripe/stripe-js';
import { PaymentService } from 'src/app/service/payment.service';
import { NotificationService } from 'src/app/service/notification.service';
import { NotificationEnum } from 'src/app/model/notification-enum';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';
import { RedirectionDetialsComponent } from '../redirection-detials/redirection-detials.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-card-details',
  templateUrl: './card-details.component.html',
  styleUrls: ['./card-details.component.scss']
})
export class CardDetailsComponent implements OnInit {

  paymentForm: FormGroup = this.fb.group({
    cardNumber: ['', [Validators.required]],
    mm: ['', [Validators.required]],
    cvv: ['', [Validators.required]],
    yy: ['']
  });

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

  // required intailised varables
  isPaymentDone: boolean = false;
  payingLoader: any = false;
  // toekn response varaibles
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
  errorMsg: any;
  clientSecret: any;
  paymentStatus: any;
  returnUrl: any;
  stripeLoaded: boolean = false;




  constructor(
    public dialogRef: MatDialogRef<CardDetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private stripeService: StripeService,
    private paymentService: PaymentService,
    private notificationService: NotificationService,
    private loginWorkflow: LoginWorkflowService,
    private dialog: MatDialog,
    private router: Router,

  ) { }

  ngOnInit(): void {
    this.returnUrl = localStorage.getItem('returnUrl') || '';
    setTimeout(() => {
      this.stripeLoaded = true;
  }, 1300); 


  }

 

  // step -1
  createToken(): void {
    this.payingLoader = true
    this.isPaymentDone = true;
    const name = 'Alore';
    this.paymentStatus = 'verifying Detilas'
    this.stripeService
      .createToken(this.card.element, { name: this.data.confirmationName })
      .subscribe((response: any) => {
        if (response.token) {
          // Use the token      
          this.errorMsg = ''
          this.payingLoader = false;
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
          if (this.data.customerId) {
            this.savecardDetails()
          }
          

        }
        else if (response.error) {
          this.paymentStatus = ''
          this.payingLoader = false;
          this.errorMsg = response.error.message || '';
        }

      });
  }


  



  savecardDetails() {
    const amount = this.data.finalPricingData > 1 ? this.data.finalPricingData : 1;
    this.paymentStatus = 'saving Card Details'
    const payload = {
      transactionAmount: '$' + amount,
      noOfUsers: this.data.noOfUsers,
      couponId: "",
      couponName: this.data.couponCode,
      planId: this.data.PlanId,
      brand: this.brand,
      cvc_Check: this.cvc_check,
      exp_Month: this.exp_Month,
      exp_Year: this.exp_Year,
      funding: this.funding,
      cardId: this.cardId,
      last4Digit: this.last4Digit,
      clientIp: this.clientIp,
      tokenId: this.tokenId,
      customerId: this.data.customerId
    }

    this.paymentService.saveBillingCardDetails(payload).subscribe((res: any) => {
      if (res.code == 200) {
        this.createPaymentIntent()
      }

    })

  }

  // step-2

  createPaymentIntent() {
    this.paymentStatus = 'creating Payment Intent'
    const amount = this.data.finalPricingData > 1 ? this.data.finalPricingData : 1
    let data = {
      amount: amount,
      customerId: this.data.customerId
    }
    this.paymentService.createPaymentIntent(data).subscribe((resp: any) => {

      this.clientSecret = resp.object;
      this.startpayment();
    })
  }

  startpayment() {
    // step-3
    // creating a New PaymentMethod
    // this.createNewMethod()
    this.confirmingCardPayment()
  }



  confirmingCardPayment() {
    this.paymentStatus = 'confirming Card Payment';
    const amount = this.data.finalPricingData > 1 ? this.data.finalPricingData : 1
    const confirmIntentPayload = {
      status: 0,
      statusMessage: "",
      paymentMethodId: "",
      couponName: this.data.couponCode,
      planId: this.data.PlanId,
      transactionAmount: '$' + amount,
      customerId: this.data.customerId,
      noOfUsers: this.data.noOfUsers,
    }

    this.stripeService.confirmCardPayment(this.clientSecret, {
      payment_method: {
        card: this.card.element,
        billing_details: {
          name: this.data.confirmationName,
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

        this.isPaymentDone = false;


      },
      (error) => {
        console.error('Error occurred:', error);
        confirmIntentPayload.status = 2;
        confirmIntentPayload.statusMessage = 'Error'
        this.notificationService.addNotification(
          'There was an error processing your payment. Please try again later.',
          'error',
          NotificationEnum.WARNING
        );
        this.isPaymentDone = false;
        this.confirmIntent(confirmIntentPayload);

      }
    );
  }







  confirmIntent(payload: any) {

    this.paymentService.confirmIntent(payload).subscribe((res: any) => {
      if(res.code ==200){
        this.paymentStatus = 'Payment Done'
        this.paymentService.callPlanMethod();
        this.paymentService.callSubscriptionInfo()
        this.dialogRef.close();
        if(window.location.href.includes('billing')){
          this.router.navigateByUrl('dashboard')
        }

      }
      

      // this.rediectToChkCredential()

    })

  }

  rediectToChkCredential() {
    if (this.returnUrl == 'campaign.alore.io' || this.returnUrl == 'blaze.alore.io'||this.returnUrl.includes('localhost')) {
      const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
      this.loginWorkflow.validateUser(
        token,
        this.returnUrl
      )
    }
    else {
      this.openreifirectionpopup();
    }

  }
  openreifirectionpopup() {
    const dialogRef = this.dialog.open(RedirectionDetialsComponent, {
      backdropClass: 'backdrop-background',
    })

    dialogRef.afterClosed().subscribe(result => {
      this.paymentService.callPlanMethod();
      




    });
  }



  close() {
    this.dialogRef.close()
  }

}
