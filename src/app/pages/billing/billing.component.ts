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
  
  isChecked: boolean = false;
  planType:number = 0;
  calculatedMonthlyPriceInYear:string = '';
  monthlyPriceInYear:string = '';
  monthlyPrice:any;
  yearlyPrice:any;
  yearlyPriceInString:string = '';
  monthlyPriceInString:string = '';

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
    
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.getPlanDetailByType();
    // this.cdr.detectChanges();
    // this.increaseUser();
  }

  increaseUser(){
    this.cdr.detectChanges();
    this.userNumber++;

    console.log('userNumber in increaseUser: ',this.userNumber);
    this.monthlyPrice = parseFloat(this.monthlyPriceInString.replace('$','')) * this.userNumber;  
    // this.monthlyPrice = '$' + this.monthlyPrice;
    this.yearlyPrice = parseFloat(this.yearlyPriceInString.replace('$',''))*this.userNumber
    // this.yearlyPrice = '$' + this.yearlyPrice;
    
  }

  decreaseUser(){
    if(this.userNumber > 1){
      this.userNumber--;
      console.log('userNumber in decreaseOrder: ',this.userNumber)
      this.monthlyPrice = parseFloat(this.monthlyPriceInString.replace('$','')) * this.userNumber
      this.monthlyPrice = '$' + this.monthlyPrice;
      this.yearlyPrice = parseFloat(this.yearlyPriceInString.replace('$',''))*this.userNumber
      this.yearlyPrice = '$' + this.yearlyPrice;
    }

  }

  getAllPlans(){
    this.paymentService.getAllPlans().subscribe((resp:any)=>{
      console.log('response in billingComponet: ',resp);
      if(resp.responseCodeJson.code == 200){
        this.plansData = resp.list;
        console.log('plansData: ',this.plansData);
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
    console.log(this.isChecked);
    if(this.isChecked){
      this.planType = 2;
      console.log('planType in toggleChange: ',this.planType);
    }
    else if(!this.isChecked){
      this.planType = 1;
      console.log('planType in toggleChange: ',this.planType);
    }
    else{
       this.planType = 0;
    }
   
    this.getPlanDetailByType();
    
  }

  getPlanDetailByTypeInitial(){
    this.paymentService.getPlanDetailByType(1).subscribe((response:any)=>{
      console.log('response in getDetailTypeInitial: ',response);
      // if(response.responseCodeJson.code == 200){
        // if(this.planType == 1){
          this.plansData = response.list;
          console.log('plansData: ',this.plansData);
        // }
        
        // if(this.planType == 1){
        //   this.plansData.forEach((data:any)=>{
        //     console.log('monthlyData: ',data);
        //     console.log('monthlyPriceInYear: ',data.yearlyPrice);
                        
        //     console.log('monthlyPrice in getPlanDetailByType: ',data.monthlyPrice);
        //     this.monthlyPriceInYear = data.monthlyPrice;
        //     this.cdr.detectChanges();
        //     console.log(data.yearlyPrice)
           
        //   })
        // }
      // }
    })
  }

  getPlanDetailByType(){
    this.paymentService.getPlanDetailByType(this.planType).subscribe((response:any)=>{
      console.log('response in getPlanDetailType: ',response);
      if(response.responseCodeJson.code == 200){
        this.plansData = response.list;
        console.log('plansData in getPlanDetailByType: ',this.plansData);
        // if(this.planType == 1){
        //   this.plansData.map((data:any)=>{
        //      console.log('data inside forEach loop of getPlanByType: ',data);
        //      this.monthlyPrice = this.userNumber * parseFloat(data.monthlyPrice.replace('$',''));
        //      console.log('monthlyPrice dataType: ',typeof  this.monthlyPrice);
        //      this.monthlyPriceInString = data.monthlyPrice;
        //      this.monthlyPrice = '$' + this.monthlyPrice;        
        //      this.yearlyPrice = '$' + this.yearlyPrice;
        //      data.yearlyPrice = this.yearlyPrice;
        //      console.log('monthlyPrice inside forEach loop of getPlanByType: ',this.monthlyPrice);
        //      console.log('yearlyPrice inside forEach loop of getPlanByType: ',this.yearlyPrice);  
        //   })
        // }
      }
    })
  }

  saveCoupon(){
    this.paymentService.saveCoupon(this.formControl.value.couponName).subscribe((resp:any)=>{
      console.log('couponValue: ',this.formControl.value.couponName);
      // localStorage.setItem('couponName', this.formControl.value.couponName);
      console.log('response of saveCoupon from billing component: ',resp);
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

}
