import { D } from '@angular/cdk/keycodes';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { NotificationEnum } from 'src/app/model/notification-enum';
import { PaymentService } from 'src/app/service/payment.service';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';
import { BillingAddressComponent } from '../../billing/billing-address/billing-address.component';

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
  constructor(
    private fb: FormBuilder,
    private paymentService: PaymentService,
    private toastNotification: ToastNotificationService,
    private dialog: MatDialog,
    public dialogRefCoupon: MatDialogRef<SaveCouponComponent>
  ) { }

  ngOnInit(): void {
  }

  saveCoupon(){
    this.paymentService.saveCoupon(this.formControl.value.couponName).subscribe((resp:any)=>{
      localStorage.setItem('couponName', this.formControl.value.couponName);
      if(resp.code == 200){
        this.toastNotification.addNotification(
          `${resp.code.message}`,
          ``,
          NotificationEnum.SUCCESS
        )
        this.dialogRefCoupon.close();
        this.openBillingPopup();
        
      } else {
        this.toastNotification.addNotification(
          `Invalid coupon. Please enter correct coupon code`,
          ``,
          NotificationEnum.WARNING
        )
        //this.dialogRefCoupon.close();
        //this.openBillingPopup();
        this.errormsg = "Invalid coupon. Please enter correct coupon code";
      }

    
    })
  }

  openBillingPopup(){
    this.dialogRefCoupon.close();
    const dialogRef = this.dialog.open(BillingAddressComponent,{
      backdropClass: 'backdrop-background',
    })
    

  }

}
