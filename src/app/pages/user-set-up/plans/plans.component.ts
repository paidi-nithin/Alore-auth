import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { PaymentService } from 'src/app/service/payment.service';
import { SaveCouponComponent } from '../../update-profile/save-coupon/save-coupon.component';
import { MatDialog } from '@angular/material/dialog';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';
import { RedirectionDetialsComponent } from '../../billing/redirection-detials/redirection-detials.component';
import { CommunicationService } from 'src/app/service/communication.service';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-plans',
  templateUrl: './plans.component.html',
  styleUrls: ['./plans.component.scss']
})
export class PlansComponent implements OnInit {
  envirnomentobject:any = environment

 //*********************************** */ new pricing-set up end **************************
  plans:any = [

    {
      name: 'Starter', price: '19', description: 'Begin your outreach, engage contacts.', mostpopular: false, ActivePlan: false, className:'plan-starter', planDetails :[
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
    { name: 'Professional', price: '49', description: 'Boost outreach, increase lead volume.', mostpopular: true, ActivePlan: false, className:'plan-professioanl', planDetails : [
      { description: 'Yes', status: 'check' },
      { description: 'Unlimited', status: 'check' },
      { description: '20 Domains', status: 'check' },
      { description: '25,000', status: 'check' },
      { description: '100,000', status: 'check' },
      { description: 'For 5 Jobs', status: 'check' },
      { description: 'Yes', status: 'check' },
      { description: 'No', status: 'cross' }
    ] },
    { name: 'Expert', price: '149', description: 'Optimize outreach, maximize lead generation with Expert Guidance and Dedicated Account Manager', mostpopular: false, ActivePlan: false, className:'plan-expert', planDetails : [
      { description: 'Yes', status: 'check' },
      { description: 'Unlimited', status: 'check' },
      { description: 'Unlimited (Fair Usage)', status: 'check' },
      { description: '100,000', status: 'check' },
      { description: '5,00,000', status: 'check' },
      { description: 'For 5 Jobs', status: 'check' },
      { description: 'Dedicated Account Manager', status: 'check' },
      { description: 'Yes', status: 'check' }
    ] },

  ];
  planTypeFlag: any = false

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
  

  ;

  PlansTypeFromControl = this.fb.group({
    toggle: [this.planTypeFlag],
  });

 //*********************************** */ new pricing-set up end **************************

  plansloader:any = false
  returnUrl:any;
  plansList:any = []
  userPermission:any;


  constructor(
    private paymentService:PaymentService,
    private fb: FormBuilder,
    private loginWorkflow: LoginWorkflowService,
    private dialog: MatDialog,
    private communicationService:CommunicationService,
    private router:Router
  ) { }




  ngOnInit(): void {
    this.returnUrl = localStorage.getItem('returnUrl') || '';
    this.userPermission = JSON.parse(localStorage.getItem('usrCompObj') || '{}').role;
    
    this.ToggleFormChanges();
    this.getPlans(1)
    
  }

  ToggleFormChanges(){
    
   
    this.PlansTypeFromControl.valueChanges.subscribe((res) => {
      this.planTypeFlag = res.toggle

      if(!res.toggle){
        this.getPlans(1)
      } else{
        this.getPlans(2)
      }
    });

  }

  getPlans(type:any){
    this.plansloader = true;
    this.paymentService.getPlanDetailByType(type).subscribe((res:any) =>{
      
      if(res.responseCodeJson.code ==200){
        this.plansList = res.list
        this.plansList.forEach((eachplandata: any) => {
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
        this.getuserplan()
      }

    })

  }

  getDescriptCondition(id: any): boolean {
    const numericId = parseInt(id, 10);
    return numericId % 2 === 0;
  }

  getuserplan(){
    this.paymentService.getUserPlan().subscribe((res:any) =>{
      this.plansloader = false;
      if(res.responseCodeJson.code ==200){
        for (let eachplan of this.plans){
          if(eachplan.planId ==  res.object.planId){
            eachplan.ActivePlan = true;
          } else{
            eachplan.ActivePlan = false;
          }
        }
      }
    })
  }

  next(){
    if(this.userPermission  != 1){
      this.communicationService.callingDataFromUserSetupSideBar(4)  
    this.router.navigateByUrl('/user-setup/confirmation')

    } else{
      this.communicationService.callingDataFromUserSetupSideBar(4)  
      this.router.navigateByUrl('/user-setup/validate-card')

    }
    
   
    

  }

  

  
  
  
  selectThisPlan(plandata:any){
    let planDetails = {
      totalAmount: this.getplanPrice(plandata),
      planId: plandata.planId,
      openBillingAddress: false
    }
    localStorage.setItem('SelectedPlanData', JSON.stringify(planDetails)); // Corrected this line
    this.next()

  }

  getplanPrice(plandata: any): number {
    let priceWithoutDollar: number;
  
    switch(plandata.planType) {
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

  getStrikePrice(planName: string): number {
    const strikePrices: { [key: string]: number } = {
      'Starter': 228,
      'Professional': 588,
      'Expert': 1788
    };
    return strikePrices[planName] || 0;
  }

  PlanActiveNext() {
    this.communicationService.callingDataFromUserSetupSideBar(5)
    this.router.navigateByUrl('/user-setup/confirmation')

}
  

}
