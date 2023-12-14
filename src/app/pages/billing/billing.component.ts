import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PlanDetails } from 'src/app/model/plan';
import { PaymentService } from 'src/app/service/payment.service';
import { BillingAddressComponent } from './billing-address/billing-address.component';
import { FormBuilder, Validators } from '@angular/forms';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';
import { NotificationEnum } from 'src/app/model/notification-enum';
import { ToastNotificationComponent } from 'src/app/shared/toast-notification/toast-notification.component';
import { ToastNotificationItemComponent } from 'src/app/shared/toast-notification/toast-notification-item/toast-notification-item.component';
import { NotificationService } from 'src/app/service/notification.service';
import { SaveCouponComponent } from '../update-profile/save-coupon/save-coupon.component';

@Component({
  selector: 'app-billing',
  templateUrl: './billing.component.html',
  styleUrls: ['./billing.component.scss'] ,
  changeDetection: ChangeDetectionStrategy.Default
})
export class BillingComponent implements OnInit,  OnChanges {
  breadcrumbData: any[]=[];
  userNumber:number = 1;
  plansData:PlanDetails[] = [];
  planId:string = '';
  isChecked: boolean = false;
  planType:number = 0;
  calculatedMonthlyPriceInYear:string = '';
  monthlyPriceInYear:string = '';
  monthlyPrice:any;
  yearlyPrice:any;
  yearlyPriceInString:string = '';
  monthlyPriceInString:string = '';
  totalAmount:number = 0;
  isPlanActivated:boolean = false;
  isMonthlyEssentialActivated:boolean = false;
  isMonthlySmartActivated:boolean = false;
  isYearlyEssentialActivated:boolean = false;
  isYearlySmartActivated:boolean = false;
  // noOfMailSe
  formControl = this.fb.group({
    couponName: ['', Validators.required],
    
  }); 
  constructor(
    private paymentService: PaymentService,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef,
    private fb: FormBuilder,
    private toastNotification: ToastNotificationService,
    private notificationService: NotificationService,
    // private cdr: ChangeDetectorRef
    ) { }

  ngOnInit(): void {
    this.breadcrumbData = [
      {
        name: 'Home',
        link: '/',
      },
      {
        name: 'Billing Details',
        link: '/billing'
      },
    ];

    // this.getAllPlans();
      this.getPlanDetailByTypeInitial();
      this.getUserPlan();

      // this.checkActivePlan();
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.getPlanDetailByType();
    // this.cdr.detectChanges();
    // this.increaseUser();
  }

  increaseUser(){
    this.cdr.detectChanges();
    this.userNumber++;

    // console.log('userNumber in increaseUser: ',this.userNumber);
    this.monthlyPrice = parseFloat(this.monthlyPriceInString.replace('$','')) * this.userNumber;  
    // this.monthlyPrice = '$' + this.monthlyPrice;
    this.yearlyPrice = parseFloat(this.yearlyPriceInString.replace('$',''))*this.userNumber
    // this.yearlyPrice = '$' + this.yearlyPrice;
    
  }

  decreaseUser(){
    if(this.userNumber > 1){
      this.userNumber--;
      // console.log('userNumber in decreaseOrder: ',this.userNumber)
      this.monthlyPrice = parseFloat(this.monthlyPriceInString.replace('$','')) * this.userNumber
      this.monthlyPrice = '$' + this.monthlyPrice;
      this.yearlyPrice = parseFloat(this.yearlyPriceInString.replace('$',''))*this.userNumber
      this.yearlyPrice = '$' + this.yearlyPrice;
    }

  }

  getAllPlans(){
    this.paymentService.getAllPlans().subscribe((resp:any)=>{
      // console.log('response in billingComponet: ',resp);
      if(resp.responseCodeJson.code == 200){
        this.plansData = resp.list;
        // console.log('plansData: ',this.plansData);
      }
    })
  }

  openbillingAddressModal(){
    const dialogRef = this.dialog.open(BillingAddressComponent,{
      backdropClass: 'backdrop-background',
    })
  }

  onToggleChange(){
    // this.isChecked = event.target.value;
    this.isChecked = !this.isChecked
    // console.log(this.isChecked);
    if(this.isChecked){
      this.planType = 2;
      // console.log('planType in toggleChange: ',this.planType);
    }
    else if(!this.isChecked){
      this.planType = 1;
      // console.log('planType in toggleChange: ',this.planType);
    }
    else{
       this.planType = 0;
    }
   
    this.getPlanDetailByType();
    
  }

  getPlanDetailByTypeInitial(){
    this.paymentService.getPlanDetailByType(1).subscribe((response:any)=>{
      // console.log('response in getDetailTypeInitial: ',response);     
          this.plansData = response.list;
          // console.log('plansData: ',this.plansData);
     
    })
  }

  getPlanDetailByType(){
    this.paymentService.getPlanDetailByType(this.planType).subscribe((response:any)=>{
      // console.log('response in getPlanDetailType: ',response);
      if(response.responseCodeJson.code == 200){
        this.plansData = response.list;
        // console.log('plansData in getPlanDetailByType: ',this.plansData);    
      }
    })
  }

  saveCoupon(){
    this.paymentService.saveCoupon(this.formControl.value.couponName).subscribe((resp:any)=>{
      // console.log('couponValue: ',this.formControl.value.couponName);
      // localStorage.setItem('couponName', this.formControl.value.couponName);
      // console.log('response of saveCoupon from billing component: ',resp);
      if(resp.code == 200 && this.formControl.value.couponName.length != 0){
          this.notificationService.addNotification(
          resp.code.message,
          'Coupon has been applied successfully',
          NotificationEnum.SUCCESS
        );       
       
        
      } else if(resp.code == 409){     

        this.notificationService.addNotification(
          resp.code.message,
          'Invalid coupon. Please enter correct one',
          NotificationEnum.WARNING
        );       
      
      }

      else{
        this.notificationService.addNotification(
          resp.code.message,
          'Please fill the coupon first',
          NotificationEnum.DANGER
        );
      }


    
    })
  }

  openCouponPopup(index:number){
    // console.log('index of plansData: ',index);
    // console.log(this.plansData[index]);
    if(this.plansData[index].planType == 1){
      let monthlyAmountInString = this.plansData[index].monthlyPrice;
      // console.log('monthlyAmountInString: ',monthlyAmountInString);
      let monthlyAmountInInteger = parseFloat(monthlyAmountInString.replace('$', ''));
      // console.log('monthlyAmountInInteger: ',monthlyAmountInInteger);
      this.totalAmount = monthlyAmountInInteger*this.userNumber;
      // console.log('totalAmount in monthlyPlan: ',this.totalAmount);
      this.planId = this.plansData[index].planId;
      // console.log('selectedPlanId: ',this.planId);
    }
    if(this.plansData[index].planType == 2){
      let yearlyAmountInString = this.plansData[index].yearlyPrice;
      // console.log('yearlyAmountInString: ',yearlyAmountInString);
      let yearlyAmountInInteger = parseFloat(yearlyAmountInString.replace('$',''));
      // console.log('yearlyAmountInInteger: ',yearlyAmountInInteger);
      this.totalAmount = yearlyAmountInInteger*this.userNumber;
      // console.log('totalAmount in yearlyPlan: ',this.totalAmount);
      this.planId = this.plansData[index].planId;
      // console.log('selectedPlanId: ',this.planId);
    }

    let planDetails = {
      totalAmount: this.totalAmount,
      planId: this.planId
    }
    const dialog = this.dialog.open(SaveCouponComponent, {
      backdropClass: 'backdrop-background',     
      // data: this.totalAmount,
      data: planDetails,
      disableClose: true

    });
  }

  getUserPlan(){
    this.paymentService.getUserPlan().subscribe((res:any)=>{
      // console.log('response in getUserPlan: ',res);
      if(res.responseCodeJson.code == 200){
        // this.isPlanActivated = true;
        // if(res.object.planId == '001'){
        //   this.isPlanActivated = true;
        //   this.isMonthlyEssentialActivated = true
        // }
        // else if(res.object.planId == '002'){
        //   this.isPlanActivated = true;
        //   this.isMonthlySmartActivated = true;
        // }
        // else if(res.object.planId == '003'){
        //   this.isPlanActivated = true;
        //   this.isYearlyEssentialActivated = true
        // }
        // else if(res.object.planId == '004'){
        //   this.isPlanActivated = true;
        //   this.isYearlySmartActivated = true
        // }
        // else{
        //   console.log('No plan activated');
        // }

        switch (res.object.planId) {
          case '001':
            this.isPlanActivated = true;
            this.isMonthlyEssentialActivated = true;
            break;
          case '002':
            this.isPlanActivated = true;
            this.isMonthlySmartActivated = true;
            break;
          case '003':
            this.isPlanActivated = true;
            this.isYearlyEssentialActivated = true;
            break;
          case '004':
            this.isPlanActivated = true;
            this.isYearlySmartActivated = true;
            break;
          default:
            // console.log('No plan activated');
        }
      }
    })
  }

  checkActivePlan(){
   for(let i=0;i<this.plansData.length;i++){
    // console.log(this.plansData[i])
   }
  }

}
