import { D } from '@angular/cdk/keycodes';
import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { NotificationEnum } from 'src/app/model/notification-enum';
import { PaymentService } from 'src/app/service/payment.service';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';
import { BillingAddressComponent } from '../../billing/billing-address/billing-address.component';
import { NotificationService } from 'src/app/service/notification.service';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';
import { RedirectionDetialsComponent } from '../../billing/redirection-detials/redirection-detials.component';
import { UserControllerService } from 'src/app/service/user-controller.service';
import { UserSetupNotificationService } from 'src/app/service/user-setup-notification.service';

@Component({
  selector: 'app-save-coupon',
  templateUrl: './save-coupon.component.html',
  styleUrls: ['./save-coupon.component.scss']
})
export class SaveCouponComponent implements OnInit {
  formControl = this.fb.group({
    couponName: ['', Validators.required],

  });
  message: string = '';
  errormsg: string = '';
  discountedPrice: any = 0;
  fullPrice: any = 0;
  discount: string = '';
  noOfUsers: any;
  returnUrl: string = '';
  removeCouponLoader:any = false;
  // discountInNumber:number = 0;
  couponLoader: any = false;
  retriveLoader:any=false;
  coupOnName: any;
  constructor(
    private fb: FormBuilder,
    private userService: UserControllerService,
    private paymentService: PaymentService,
    private toastNotification: ToastNotificationService,
    private notificationService: UserSetupNotificationService,
    private dialog: MatDialog,
    public dialogRefCoupon: MatDialogRef<SaveCouponComponent>,
    private loginWorkflow: LoginWorkflowService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {

  }

  ngOnInit(): void {
    this.returnUrl = localStorage.getItem('returnUrl') || '';
    this.getUsersList()
    // this.retriveCoupon()
    console.log("save this.coupOnName",this.data)

    this.fullPrice = this.data.totalAmount;
  }




  getUsersList() {
    this.userService.getUserData().subscribe((resp: any) => {
      if (resp.responseCodeJson.code === 200) {
        this.noOfUsers = resp.list.length
        localStorage.setItem('TeamList', JSON.stringify(resp.list))
      }
    })
  }

  saveCoupon(action: string) {
    this.couponLoader = true
    let data = {
      couponName: this.formControl.value.couponName,
      planId: this.data.planId,
      
    }

    
    this.paymentService.saveCoupon(data).subscribe((resp: any) => {
      localStorage.setItem('couponName in saveCoupon: ', this.formControl.value.couponName);
      this.couponLoader = false;

      if (resp.responseCodeJson.code == 200 && this.formControl.value.couponName.length != 0) {
        
        this.discount = resp.object;
        let discountInNumber = parseFloat(this.discount.replace('%', ''));
        this.discountedPrice = this.data.totalAmount - (this.data.totalAmount * (discountInNumber / 100));
        console.log('discountedPrice', this.discountedPrice);
        if (resp.object == '100%' && this.formControl.value.couponName.toLowerCase() != 'alr90d') {
          // redirect to creds
          if(this.data.openBillingAddress != false){
            this.rediectToChkCredential()
            this.paymentService.callSubscriptionInfo()
          } else{
            this.dialogRefCoupon.close({
              couponName:this.formControl.value.couponName,
              discount:this.discount
            });

          }
         
        } else {
          console.log('discountedPrice', this.discountedPrice);
          this.openBillingPopup(action);

        }

        this.notificationService.addNotification(
          resp.responseCodeJson.message,
          'Coupon has been applied successfully',
          NotificationEnum.SUCCESS
        );


      } else if (resp.responseCodeJson.code == 409) {

        this.errormsg = "Invalid CoupOn Code"

      }

      else {
        this.notificationService.addNotification(
          resp.responseCodeJson.message,
          'Please fill the coupon first',
          NotificationEnum.DANGER
        );
      }


    })
  }

  openBillingPopup(action: string) {
    if(this.data.openBillingAddress != false){
      this.data = action == 'save' ? parseInt(this.discountedPrice) : parseInt(this.fullPrice);
     
      this.dialogRefCoupon.close({
        couponName:this.formControl.value.couponName,
        discount:this.discount
      });
      let dialogRef = this.dialog.open(BillingAddressComponent, {
        backdropClass: 'backdrop-background',
        data: { 
          finalPricingData: this.data * this.noOfUsers, 
          couponCode: this.formControl.value.couponName,
          noOfUsers:this.noOfUsers,
          planId:this.data.planId,
          showsave:false
         }
      })
      dialogRef.afterClosed().subscribe(result => {
        this.paymentService.callPlanMethod()
  
      });

    } else{
      this.removeCouponLoader = true;
      this.paymentService.deleteCouponCode().subscribe((res: any) => {
        this.removeCouponLoader = false;
        this.dialogRefCoupon.close({
          couponName:this.formControl.value.couponName,
          discount:this.discount
        });
       
      })

      
     


    }
   

    



  }

  retriveCoupon() {
    this.retriveLoader = true
    this.paymentService.retriveCoupon().subscribe((res: any) => {
      this.retriveLoader = false;
      if (res.responseCodeJson.code == 200) {
        this.coupOnName = res.object
        this.formControl.patchValue({
          couponName: res.object
        });
        
        
      }
    })

  }


  rediectToChkCredential() {

    if (this.returnUrl == 'campaign.alore.io' || this.returnUrl == 'blaze.alore.io' ||this.returnUrl.includes('localhost')) {

      const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;

      this.loginWorkflow.validateUser(
        token,
        this.returnUrl
      )
      
      this.dialogRefCoupon.close({
        couponName:this.formControl.value.couponName,
        discount:this.discount
      });
    }
    else {
      this.dialogRefCoupon.close({
        couponName:this.formControl.value.couponName,
        discount:this.discount
      });
      this.openreifirectionpopup();


    }







  }

  openreifirectionpopup() {
    const dialogRef = this.dialog.open(RedirectionDetialsComponent, {
      backdropClass: 'backdrop-background',
    })

    dialogRef.afterClosed().subscribe(result => {
      this.paymentService.callPlanMethod()




    });
  }

  close(){
    this.dialogRefCoupon.close()

  }

}
