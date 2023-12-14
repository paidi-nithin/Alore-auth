import { D } from '@angular/cdk/keycodes';
import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { NotificationEnum } from 'src/app/model/notification-enum';
import { PaymentService } from 'src/app/service/payment.service';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';
import { BillingAddressComponent } from '../../billing/billing-address/billing-address.component';
import { NotificationService } from 'src/app/service/notification.service';

@Component({
  selector: 'app-save-coupon',
  templateUrl: './save-coupon.component.html',
  styleUrls: ['./save-coupon.component.scss']
})
export class SaveCouponComponent implements OnInit {
  formControl = this.fb.group({
    couponName: ['', Validators.required],
    
  });  
  message:string = '';
  errormsg:string ='';
  discountedPrice:number = 0;
  fullPrice:number = 0;
  discount:string = '';
  // discountInNumber:number = 0;
  constructor(
    private fb: FormBuilder,
    private paymentService: PaymentService,
    private toastNotification: ToastNotificationService,
    private notificationService: NotificationService,
    private dialog: MatDialog,
    public dialogRefCoupon: MatDialogRef<SaveCouponComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { 
    
  }

  ngOnInit(): void {
    // console.log('data in saveCoupon dialog: ',this.data);
    // console.log('planId in saveCoupon dialog: ',this.data.planId);
    // if(this.data == null){
    //   this.data.totalAmount = 29;
    //   console.log('totalAmount in saveCoupon if data is null: ',this.data.totalAmount)
    //   this.data.planId = "001"
    //   console.log('planId in saveCoupon if data is null: ',this.data.planId)
    // }


    // new way 
    if (this.data == null || this.data == undefined) {
      this.data = {}; // Initialize this.data if it's null
      this.data.totalAmount = 29;
      // console.log('totalAmount in saveCoupon if data is null: ', this.data.totalAmount);
      this.data.planId = "001";
      // console.log('planId in saveCoupon if data is null: ', this.data.planId);
    } else {
      // Check for specific properties before accessing them
      if (this.data.totalAmount === undefined) {
        this.data.totalAmount = 29;
        // console.log('totalAmount in saveCoupon if data is null: ', this.data.totalAmount);
      }
      if (this.data.planId === undefined) {
        this.data.planId = "001";
        // console.log('planId in saveCoupon if data is null: ', this.data.planId);
      }
    }
    // new way end
    
    localStorage.setItem('planId',this.data.planId);
    this.fullPrice = this.data.totalAmount;
    // console.log('full price in saveCoupon in ngOnInit: ',this.fullPrice);
  }

  saveCoupon(action:string){
    let data = {
      couponName: this.formControl.value.couponName,
      planId: this.data.planId
    }
   
    // console.log('data in saveCoupon: ',data);
    // this.paymentService.saveCoupon(this.formControl.value.couponName).subscribe((resp:any)=>
    this.paymentService.saveCoupon(data).subscribe((resp:any)=>{
      // console.log('couponValue: ',this.formControl.value.couponName);
      localStorage.setItem('couponName in saveCoupon: ', this.formControl.value.couponName);    

      if(resp.responseCodeJson.code == 200 && this.formControl.value.couponName.length != 0){
        this.discount = resp.object;
        // console.log('discount: ',this.discount);
        let discountInNumber = parseFloat(this.discount.replace('%', ''));
        // console.log('discountInNumber: ',discountInNumber);
        
        // this.discountedPrice = this.data - (this.data * (discountInNumber/100));
        this.discountedPrice = this.data.totalAmount - (this.data.totalAmount * (discountInNumber/100));
        // this.discountedPrice = this.data - 20;
        // console.log('discountedPrice: ',this.discountedPrice);
        this.notificationService.addNotification(
        resp.responseCodeJson.message,
        'Coupon has been applied successfully',
        NotificationEnum.SUCCESS
      );       
          this.openBillingPopup(action);
      
    } else if(resp.responseCodeJson.code == 409){     

      this.notificationService.addNotification(
        resp.responseCodeJson.message,
        'Invalid coupon. Please enter correct one',
        NotificationEnum.WARNING
      );       
    
    }

    else{
      this.notificationService.addNotification(
        resp.responseCodeJson.message,
        'Please fill the coupon first',
        NotificationEnum.DANGER
      );
    }

    
    })
  }

  openBillingPopup(action:string){
    this.data = action == 'save' ? this.discountedPrice : this.fullPrice;
    // console.log('data in openBillingPopup from saveCoupon: ',this.data);
    this.dialogRefCoupon.close();
    const dialogRef = this.dialog.open(BillingAddressComponent,{
      backdropClass: 'backdrop-background',
      // data: this.discountedPrice
      data: this.data
    })
    
    
  }

}
