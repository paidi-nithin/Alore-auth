import { ChangeDetectionStrategy, Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PlanDetails } from 'src/app/model/plan';
import { PaymentService } from 'src/app/service/payment.service';
import { BillingAddressComponent } from './billing-address/billing-address.component';
import { FormBuilder, Validators } from '@angular/forms';
import { NotificationEnum } from 'src/app/model/notification-enum';
import { NotificationService } from 'src/app/service/notification.service';
import { SaveCouponComponent } from '../update-profile/save-coupon/save-coupon.component';
import { Subscription } from 'rxjs';
import { RedirectionDetialsComponent } from './redirection-detials/redirection-detials.component';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';
import { AuthService } from 'src/app/service/auth.service';
import { Router } from '@angular/router';
import { CancelSubscriptionConfirmationComponent } from '../billing-subsciption-info/cancel-subscription-confirmation/cancel-subscription-confirmation.component';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-billing',
  templateUrl: './billing.component.html',
  styleUrls: ['./billing.component.scss'],
  changeDetection: ChangeDetectionStrategy.Default
})
export class BillingComponent implements OnInit {
  envirnomentobject:any = environment
  @Input() hideHeader: boolean | any;
  private subscription: Subscription | undefined;
  userpermission: any;
  plansData: PlanDetails[] = [];
  planId: string = '';
  planType: number = 0;
  totalAmount: number = 0;
  isPlanActivated: boolean = false;
  returnUrl: any;
  billingLoader: any = false;
  havingActiveplans: any = false;
  userplanobj: any;

  formControl = this.fb.group({
    couponName: ['', Validators.required],

  });




  plans: any = [
    {
      name: 'Starter', price: '19', description: 'Begin your outreach, engage contacts.', mostpopular: false, ActivePlan: false,
      planDetails: [
        { description: 'Yes', status: 'check' },
        { description: 'Unlimited', status: 'check' },
        { description: '5 Domains', status: 'check' },
        { description: '1000', status: 'check' },
        { description: '5,000', status: 'check' },
        { description: 'No', status: 'cross' },
        { description: 'No', status: 'cross' },
        { description: 'No', status: 'cross' }
      ]
    },
    {
      name: 'Professional', price: '49', description: 'Boost outreach, increase lead volume.', mostpopular: true, ActivePlan: false,
      planDetails: [
        { description: 'Yes', status: 'check' },
        { description: 'Unlimited', status: 'check' },
        { description: '20 Domains', status: 'check' },
        { description: '25,000', status: 'check' },
        { description: '100,000', status: 'check' },
        { description: 'For 5 Jobs', status: 'check' },
        { description: 'Yes', status: 'check' },
        { description: 'No', status: 'cross' }
      ]
    },
    {
      name: 'Expert', price: '149', description: 'Optimize outreach, maximize lead generation with Expert Guidance and Dedicated Account Manager', mostpopular: false, ActivePlan: false,
      planDetails: [
        { description: 'Yes', status: 'check' },
        { description: 'Unlimited', status: 'check' },
        { description: 'Unlimited (Fair Usage)', status: 'check' },
        { description: '100,000', status: 'check' },
        { description: '5,00,000', status: 'check' },
        { description: 'For 5 Jobs', status: 'check' },
        { description: 'Dedicated Account Manager', status: 'check' },
        { description: 'Yes', status: 'check' }
      ]
    },

  ];

  planTypeFlag: any = false;

  categories: any = [
    {
      name: 'Free Email Verification',
      tip: 'Check email validity.'
    },
    {
      name: 'Connected Email Accounts',
      tip: 'Link multiple emails.'
    },
    {
      name: 'Email Warmups',
      tip: 'Increase email volume.'
    },
    {
      name: 'Uploaded Contacts',
      tip: 'Manage contacts list.'
    },
    {
      name: 'Monthly Email Volume',
      tip: 'Monthly email quota.'
    },
    {
      name: 'Team Mates',
      tip: 'Add team members.'
    },
    {
      name: 'Priority Support',
      tip: 'Fast support help.'
    },
    {
      name: 'Expert Guidance',
      tip: 'Pro tips & advice.'
    }
  ];




  PlansTypeFromControl = this.fb.group({
    toggle: [this.planTypeFlag],
  });




  constructor(
    private paymentService: PaymentService,
    private dialog: MatDialog,
    private fb: FormBuilder,
    private notificationService: NotificationService,
    private loginWorkflow: LoginWorkflowService,
    private authService: AuthService,
    private router: Router    // private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {

    this.subscription = this.paymentService.callingUserPlan$.subscribe(() => {
      this.getUserPlan();
    });


    this.returnUrl = localStorage.getItem('returnUrl') || '';
    this.getuserRole();
    this.ToggleFormChanges();
    // this.getplan(1);
    this.getUserPlan()
    // this.checkActivePlan();
  }

  getplanPrice(plandata: any): number {
    let priceWithoutDollar: number;

    switch (plandata.planType) {
      case 1:
        priceWithoutDollar = parseFloat(plandata.monthlyPrice.replace('$', ''));
        break;
      case 2:
        priceWithoutDollar = parseFloat(plandata.yearlyPrice.replace('$', ''));
        break;
      default:
        priceWithoutDollar = 0; // Default value if no matching case
    }

    return priceWithoutDollar;
  }





  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }


  ToggleFormChanges() {
    this.PlansTypeFromControl.valueChanges.subscribe((res) => {
      this.planTypeFlag = res.toggle
      if (res.toggle) {
        this.getplan(2)
      } else {
        this.getplan(1)
      }
    });
  }




  getuserRole() {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    this.authService.getUserRole(token).subscribe((resp: any) => {
      if (resp.responseCodeJson.code == 200) {
        this.userpermission = resp.object;

      }
    })
  }







  getplan(type: any,callgetuserplanStatus?:any) {
    this.billingLoader = true;
    this.paymentService.getPlanDetailByType(type).subscribe((response: any) => {
      this.billingLoader = false;

      this.plansData = response.list;

      this.plansData.forEach((eachplandata: any) => {
        // Find the existing plan by name
        let existingPlan = this.plans.find((plan: any) => plan.name === eachplandata.planName);

        if (existingPlan) {
          // If the plan exists, update its properties
          Object.assign(existingPlan, eachplandata);
        } else {
          // If the plan does not exist, add it to the plans array
          this.plans.push(eachplandata);
        }
      });
      this.plans.forEach((plan: any) => {
        plan.ActivePlan = (plan.planId === this.userplanobj.planId);
      });

      // if(callgetuserplanStatus){
      // this.getUserPlan();


      // }
    });
  }

  openbillingaddress(plandetails: any) {
    if (this.userpermission == 1) {
      const plandetailsObject = {
        planAmount: this.getplanPrice(plandetails),
        planId: plandetails.planId
      }


      if (this.havingActiveplans && this.userplanobj.subscriptionId && this.userplanobj.customerId) {
        this.openAlertDialog(plandetailsObject)

      } else {
        let dialogRef = this.dialog.open(BillingAddressComponent, {
          backdropClass: 'backdrop-background',
          data: {
            plandetailsObject
          }
        })
    
        dialogRef.afterClosed().subscribe(() => {
          this.paymentService.callPlanMethod()
        });
        

      }

    }



  }

  openBillingaddressDashBaord(plandetailsObject:any){
    let dialogRef = this.dialog.open(BillingAddressComponent, {
      backdropClass: 'backdrop-background',
      data: {
        plandetailsObject
      }
    })

    dialogRef.afterClosed().subscribe(() => {
      this.paymentService.callPlanMethod()
    });

  }




  openAlertDialog(plandetailsObject:any) {
    const dailogref = this.dialog.open(CancelSubscriptionConfirmationComponent, {
      backdropClass: 'backdrop-background',
      data: {
        subscriptionId: this.userplanobj.subscriptionId,
        customerId: this.userplanobj.customerId,
        showconfirmationmsg: true,


      }

    })
    dailogref.afterClosed().subscribe((result: any) => {
      if (result == true) {
        this.getUserPlan()
        this.openBillingaddressDashBaord(plandetailsObject)


      }


    });
  }

  getUserPlan(callgetPlanStatus?: any) {
    this.billingLoader = true;

    this.paymentService.getUserPlan().subscribe((res: any) => {
      const responseCode = res?.responseCodeJson?.code;

      if (responseCode === 200) {
        this.userplanobj = res.object;
        this.havingActiveplans = true;

        if(this.userplanobj.planType == 1){
          this.PlansTypeFromControl.patchValue({
            toggle: false
          });

        } else{

          this.PlansTypeFromControl.patchValue({
            toggle: true
          });
        }
        
        // this.plans.forEach((plan: any) => {
        //   plan.ActivePlan = (plan.planId === res.object.planId);
        // });

      } else {
        this.havingActiveplans = false;
        this.PlansTypeFromControl.patchValue({
          toggle: false
        });
        this.userplanobj = {}
        this.plans.forEach((plan: any) => {
          plan.ActivePlan = false;
        });

        
      }


    });
  }






  rediectToChkCredential() {
    if (this.returnUrl == 'campaign.alore.io' || this.returnUrl == 'blaze.alore.io' ||this.returnUrl.includes('localhost') ) {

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
      disableClose: true
    })

    dialogRef.afterClosed().subscribe(result => {
      if (result.includes('billing')) {
        this.router.navigateByUrl('/dashboard')
      }
      this.paymentService.callPlanMethod()
    });
  }

  get breadcrumbData() {
    return [
      {
        name: 'Admin Portal',
        link: '/dashboard',
      },
      {
        name: 'Plans',
        link: '/dashboard/billing-page'
      },
    ];
  }


  getStrikePrice(planName: string): number {
    const strikePrices: { [key: string]: number } = {
      'Starter': 228,
      'Professional': 588,
      'Expert': 1788
    };
    return strikePrices[planName] || 0;
  }

}
