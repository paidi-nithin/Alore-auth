import { ChangeDetectorRef, Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { Validators, FormBuilder } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { NotificationEnum } from 'src/app/model/notification-enum';
import { PlanDetails } from 'src/app/model/plan';
import { AuthService } from 'src/app/service/auth.service';
import { CommonService } from 'src/app/service/common.service';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';
import { NotificationService } from 'src/app/service/notification.service';
import { PaymentService } from 'src/app/service/payment.service';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';
import { CancelSubscriptionConfirmationComponent } from '../billing-subsciption-info/cancel-subscription-confirmation/cancel-subscription-confirmation.component';
import { RedirectionDetialsComponent } from '../billing/redirection-detials/redirection-detials.component';
import { SaveCouponComponent } from '../update-profile/save-coupon/save-coupon.component';
@Component({
  selector: 'app-billing-without-subscription',
  templateUrl: './billing-without-subscription.component.html',
  styleUrls: ['./billing-without-subscription.component.scss']
})
export class BillingWithoutSubscriptionComponent implements OnInit,OnChanges {

  private subscription: Subscription | undefined;
  userpermission: any;
  breadcrumbData: any[] = [];
  userNumber: number = 1;
  plansData: PlanDetails[] = [];
  planId: string = '';
  isChecked: boolean = false;
  planType: number = 0;
  calculatedMonthlyPriceInYear: string = '';
  monthlyPriceInYear: string = '';
  monthlyPrice: any;
  yearlyPrice: any;
  yearlyPriceInString: string = '';
  monthlyPriceInString: string = '';
  totalAmount: number = 0;
  isPlanActivated: boolean = false;
  isMonthlyEssentialActivated: boolean = false;
  isMonthlySmartActivated: boolean = false;
  isYearlyEssentialActivated: boolean = false;
  isYearlySmartActivated: boolean = false;
  returnUrl: any;
  // noOfMailSe
  billingLoader: any = false;
  havingActiveplans:any=false;
  userplanobj:any;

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
    private loginWorkflow: LoginWorkflowService,
    private authService: AuthService,
    private router: Router,
    private commonService:CommonService
    // private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.subscription = this.paymentService.callingUserPlan$.subscribe(() => {
      this.getUserPlan();
    });
    

    this.returnUrl = localStorage.getItem('returnUrl') || '';
    this.getuserRole()
    this.getPlanDetailByTypeInitial();

    // this.checkActivePlan();
  }




  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.getPlanDetailByType();
    // this.cdr.detectChanges();
    // this.increaseUser();
  }


  getuserRole() {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    this.authService.getUserRole(token).subscribe((resp: any) => {
      if(resp.responseCodeJson.code == 200){
        this.userpermission = resp.object;
        
      }
    })
  }

  increaseUser() {
    this.cdr.detectChanges();
    this.userNumber++;

    // console.log('userNumber in increaseUser: ',this.userNumber);
    this.monthlyPrice = parseFloat(this.monthlyPriceInString.replace('$', '')) * this.userNumber;
    // this.monthlyPrice = '$' + this.monthlyPrice;
    this.yearlyPrice = parseFloat(this.yearlyPriceInString.replace('$', '')) * this.userNumber
    // this.yearlyPrice = '$' + this.yearlyPrice;

  }

  decreaseUser() {
    if (this.userNumber > 1) {
      this.userNumber--;
      // console.log('userNumber in decreaseOrder: ',this.userNumber)
      this.monthlyPrice = parseFloat(this.monthlyPriceInString.replace('$', '')) * this.userNumber
      this.monthlyPrice = '$' + this.monthlyPrice;
      this.yearlyPrice = parseFloat(this.yearlyPriceInString.replace('$', '')) * this.userNumber
      this.yearlyPrice = '$' + this.yearlyPrice;
    }

  }

  getAllPlans() {
    this.paymentService.getAllPlans().subscribe((resp: any) => {
      if (resp.responseCodeJson.code == 200) {
        this.plansData = resp.list;
      }
    })
  }



  onToggleChange() {
    this.isChecked = !this.isChecked
    if (this.isChecked) {
      this.planType = 2;
    }
    else if (!this.isChecked) {
      this.planType = 1;
    }
    else {
      this.planType = 0;
    }

    this.getPlanDetailByType();

  }

  getPlanDetailByTypeInitial() {
    this.billingLoader = true;
    this.paymentService.getPlanDetailByType(1).subscribe((response: any) => {
      this.billingLoader = false;
      this.plansData = response.list;
      for (let plandata of this.plansData){
        if(parseInt(plandata.planId)%2 ==0){
          plandata.mostpopular = true;

        } else{
          plandata.mostpopular = false;
          
        }
      }

      this.getUserPlan();



    })
  }

  getPlanDetailByType() {

    this.paymentService.getPlanDetailByType(this.planType).subscribe((response: any) => {

      if (response.responseCodeJson.code == 200) {
        this.plansData = response.list;
        for (let plandata of this.plansData){
          if(parseInt(plandata.planId)%2 ==0){
            plandata.mostpopular = true;
  
          } else{
            plandata.mostpopular = false;
            
          }
        }
  
        this.getUserPlan()

      }
    })
  }

  saveCoupon() {
    this.paymentService.saveCoupon(this.formControl.value.couponName).subscribe((resp: any) => {
      // console.log('couponValue: ',this.formControl.value.couponName);
      // localStorage.setItem('couponName', this.formControl.value.couponName);
      // console.log('response of saveCoupon from billing component: ',resp);
      if (resp.code == 200 && this.formControl.value.couponName.length != 0) {
        this.notificationService.addNotification(
          resp.code.message,
          'Coupon has been applied successfully',
          NotificationEnum.SUCCESS
        );


      } else if (resp.code == 409) {

        this.notificationService.addNotification(
          resp.code.message,
          'Invalid coupon. Please enter correct one',
          NotificationEnum.WARNING
        );

      }

      else {
        this.notificationService.addNotification(
          resp.code.message,
          'Please fill the coupon first',
          NotificationEnum.DANGER
        );
      }



    })
  }

  openCouponPopup(index: number) {
    if (this.plansData[index].planType == 1) {
      let monthlyAmountInString = this.plansData[index].monthlyPrice;
      let monthlyAmountInInteger = parseFloat(monthlyAmountInString.replace('$', ''));
      this.totalAmount = monthlyAmountInInteger * this.userNumber;
      this.planId = this.plansData[index].planId;
    }
    if (this.plansData[index].planType == 2) {
      let yearlyAmountInString = this.plansData[index].yearlyPrice;
      let yearlyAmountInInteger = parseFloat(yearlyAmountInString.replace('$', ''));
      this.totalAmount = yearlyAmountInInteger * this.userNumber;
      this.planId = this.plansData[index].planId;
    }

    let planDetails = {
      totalAmount: this.totalAmount,
      planId: this.planId
    }
    

    if(this.havingActiveplans && this.userplanobj.customerId && this.userplanobj.customerId){
      this.openAlertDialog(index)

    } else{
      const dialog = this.dialog.open(SaveCouponComponent, {
        backdropClass: 'backdrop-background',
        data: planDetails,
      });
      dialog.afterClosed().subscribe(result => {
        this.paymentService.callPlanMethod()
  
      });
      

    }
    
  }



  openAlertDialog(index:any){
    const dailogref = this.dialog.open(CancelSubscriptionConfirmationComponent,{
      backdropClass: 'backdrop-background',
      data:{
        subscriptionId:this.userplanobj.subscriptionId,
        customerId:this.userplanobj.customerId,
        showconfirmationmsg:true,


      }
      
    })
    dailogref.afterClosed().subscribe((result: any) => {
      if(result == true){
        // openCoupon
        this.getUserPlan(index);
        // this.openCouponPopup(index)

      }
     
     
    });
  }

  getUserPlan(index?:any) {
    this.paymentService.getUserPlan().subscribe((res: any) => {
      if (res.responseCodeJson && res.responseCodeJson.code === 200) {
        // Check if plansData is not empty
        this.userplanobj = res.object 
        this.havingActiveplans = true
        if (this.plansData && this.plansData.length > 0) {
          for (let item of this.plansData) {


            if (item.planId === res.object.planId) {
              item.isActive = true;
            } else {
              item.isActive = false;
            }
          }
          // console.log('Updated plans list:', this.plansData);

        switch (res.object.planId) {
          case '001':
            this.isPlanActivated = true;
            this.isMonthlyEssentialActivated = true;
            this.isMonthlySmartActivated = false;  
            this.isYearlyEssentialActivated = false;
            this.isYearlySmartActivated = false;
            break;
          case '002':
            this.isPlanActivated = true;
            this.isMonthlySmartActivated = true;
            this.isMonthlyEssentialActivated = false;
            this.isYearlyEssentialActivated = false;
            this.isYearlySmartActivated = false;
            break;
          case '003':
            this.isPlanActivated = true;
            this.isYearlyEssentialActivated = true;
            this.isMonthlySmartActivated = false;
            this.isMonthlyEssentialActivated = false;
            this.isYearlySmartActivated = false;
            
            break;
          case '004':
            this.isPlanActivated = true;
            this.isYearlySmartActivated = true;
            this.isYearlyEssentialActivated = false;
            this.isMonthlySmartActivated = false;
            this.isMonthlyEssentialActivated = false;
            

            break;
          default:
          // console.log('No plan activated');
        }
      }

      } else {
        this.havingActiveplans = false;
        if(index){
        this.openCouponPopup(index)


        }
        
        
      }
    });
  }


  checkActivePlan() {
    for (let i = 0; i < this.plansData.length; i++) {
      // console.log(this.plansData[i])
    }
  }

  // to avoid the incrementation while clicking the upper arrow and down arrow
  preventArrowKey(event: any) {
    event.preventDefault();
  }


  rediectToChkCredential() {
    if (this.returnUrl == 'campaign.alore.io' || this.returnUrl == 'blaze.alore.io' ||  this.returnUrl.includes('localhost')) {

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
      disableClose:true
    })

    dialogRef.afterClosed().subscribe(result => {
      if(result.includes('billing')){
        this.router.navigateByUrl('/dashboard')
      }
      this.paymentService.callPlanMethod()
    });
  }

}
