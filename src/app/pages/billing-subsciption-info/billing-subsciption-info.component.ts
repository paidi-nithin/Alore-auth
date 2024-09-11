import { Component, Input, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CommonService } from 'src/app/service/common.service';
import { PaymentService } from 'src/app/service/payment.service';
import { CardDetailsComponent } from '../billing/card-details/card-details.component';
import { BillingAddressComponent } from '../billing/billing-address/billing-address.component';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';
import { CancelSubscriptionConfirmationComponent } from './cancel-subscription-confirmation/cancel-subscription-confirmation.component';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-billing-subsciption-info',
  templateUrl: './billing-subsciption-info.component.html',
  styleUrls: ['./billing-subsciption-info.component.scss']
})
export class BillingSubsciptionInfoComponent implements OnInit {
  @Input() userPermission:any;
  SubscriptionCardNumber:any
  columns:any[] = []
  items:any[] = [1,2,3,4,5,6,7,8];
  billingHistoryLoader:any = false;
  subscriptionDetailsLoader:any = false;
  billingHistoryList:any =[];
  subscriptionDetails:any;
  PlanAmount:any;
  breadcrumbData:any = [
    {
      name: 'Admin Portal',
      link: '/dashboard',
    },
    {
      name: 'Billing',
      link: '/dashboard/billing-page'
    },

  ]
  
  constructor(
   private paymentService:PaymentService,
   private commonService: CommonService,
   private dialog: MatDialog,
   private loginWorkflow:LoginWorkflowService,
   private router: Router,
  ) { }
  

  ngOnInit(): void {

    this.getBillingHistory();
    this.getSubscriptionInfo();
    this.cardRetrive();
    
  }

  getBillingHistory(){
    this.billingHistoryLoader = true
    this.paymentService.getBillingHistory().subscribe((resp:any) =>{
    this.billingHistoryLoader = false;
    if(resp.responseCodeJson.code ==200){
      this.billingHistoryList = resp.list
      

    }      


    })

  }

  getTime(arg:any){
    const date = new Date(arg);
    const formattedDate = date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    
    return formattedDate
  }

  formatcreditCard(value:any){
   return `************${value}`
    
  }

  getSubscriptionInfo(){
    this.subscriptionDetailsLoader = true;
    this.paymentService.getSubscriptionInfo().subscribe((resp:any) =>{
      this.subscriptionDetailsLoader = false;
      if(resp.responseCodeJson.code ==200){
        this.subscriptionDetails = resp?.object;
        this.getUseractiveplanDetails();
        
      } else if(resp.responseCodeJson.code == 409){
        this.subscriptionDetails = ''
      }

    })
  }

  getpayment(status:any){
    if(status == 1){
      return 'success'
    }
    else if(status == 2){
      return 'Error'
    } else{
      return 'NA'

    }
    
  }

  getUseractiveplanDetails(){
    this.paymentService.getUserPlan().subscribe((res: any) => {
      if (res.responseCodeJson && res.responseCodeJson.code === 200) {
        if(res.object.planId == this.subscriptionDetails.planId){
          if(res.object.planType == 1){
            this.PlanAmount = res.object.monthlyPrice
          }else if(res.object.planType==2){
            this.PlanAmount = res.object.yearlyPrice

          }
          
        }
        

      } 
    });
  }

  cardRetrive() {
    this.paymentService.RetriveCardData().subscribe((res: any) => {
      if (res.responseCodeJson.code == 200) {
        this.SubscriptionCardNumber = res.object.last4Digit
      }
    })

  }


  

  
  cancelSubscription() {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    const dailogref = this.dialog.open(CancelSubscriptionConfirmationComponent,{
      backdropClass: 'backdrop-background',
      data:{
        subscriptionId:this.subscriptionDetails.subscriptionId,
        customerId:this.subscriptionDetails.customerId,
        showconfirmationmsg:false


      }
      
    })
    dailogref.afterClosed().subscribe((result: any) => {
      if(result== true){
        this.getSubscriptionInfo();
        this.paymentService.callSubscriptionInfo()
        this.loginWorkflow.validateUser(
          token,''
        )

      }
     
     
    });
  }

  EditCardDetails(){
    let amount = parseFloat(this.PlanAmount.replace('$', ''));
    if(this.subscriptionDetails.couponName.toLowerCase() === 'alr90d'){
      amount = 0
      
    } else{
      amount = parseFloat(this.PlanAmount.replace('$', ''));
    }
    const data = {
      customerId:this.subscriptionDetails.customerId,
        finalPricingData:amount,
        confirmationName:this.subscriptionDetails.userName,
        couponCode:this.subscriptionDetails.couponName,
        noOfUsers:JSON.parse(localStorage.getItem('TeamList')||'[]')?.length,
        PlanId:this.subscriptionDetails.planId
    }

    const dialogRef = this.dialog.open(CardDetailsComponent,{
      backdropClass: 'backdrop-background',
      disableClose:false,
      data:{
        customerId:this.subscriptionDetails.customerId,
        finalPricingData:amount*data.noOfUsers,
        confirmationName:this.subscriptionDetails.userName,
        couponCode:this.subscriptionDetails.couponName,
        noOfUsers:data.noOfUsers,
        PlanId:this.subscriptionDetails.planId,
        callDeleteApi:true
      }
    })
    dialogRef.afterClosed().subscribe((result:any) =>{
      this.getSubscriptionInfo();
      this.cardRetrive()
    })

  }
  getplanPrice(plandata: any): number {
    let priceWithoutDollar: number = parseFloat(plandata.subscriptionAmount.replace('$', ''));
    return priceWithoutDollar;
  }
  


  EditBillingDetials(){
    const plandetailsObject = {
      planAmount : this.getplanPrice(this.subscriptionDetails),
      planId:this.subscriptionDetails.planId
    }
    const dialogRef = this.dialog.open(BillingAddressComponent,{
      backdropClass: 'backdrop-background',
      data:{
        showSave:true,
        plandetailsObject


      }
    })
    dialogRef.afterClosed().subscribe((result:any) =>{
      if(result){
        this.getSubscriptionInfo();
        this.cardRetrive()
        this.getBillingHistory()

      }
    
    })

    
    
  }

  ShiftToBillingSection(){
    this.router.navigateByUrl('/dashboard/plans')
    
  }
  
  isCouponDisabled(couponName: any): boolean {
    
    return environment.validCoupons.includes(couponName.toLowerCase());
  }


}
