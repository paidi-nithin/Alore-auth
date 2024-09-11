import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommunicationService } from 'src/app/service/communication.service';
import { PaymentService } from 'src/app/service/payment.service';

@Component({
  selector: 'app-active-plan',
  templateUrl: './active-plan.component.html',
  styleUrls: ['./active-plan.component.scss']
})
export class ActivePlanComponent implements OnInit {


          /*************** removed it in the section as sir recommneded ***********************************/
  planDetails:any;
  showEmptyMsg:any = false;
  billingLoader:any =true;
  
  

  constructor(
    private paymentService:PaymentService,
    private communicationService:CommunicationService,
    private router:Router
  ) { }

  ngOnInit(): void {
    this.getuserplan()
  }
    getuserplan(){
      this.billingLoader = true
      this.paymentService.getUserPlan().subscribe((res:any) =>{
        this.billingLoader = false
        if(res.responseCodeJson.code ==200){
          this.showEmptyMsg = false;
          this.planDetails = res.object
          
        } else{
          this.showEmptyMsg = true;
        }
      })
  }

  getDescriptCondition(id: any): boolean {
    const numericId = parseInt(id, 10);
    return numericId % 2 === 0;
  }


  next(){
    this.communicationService.callingDataFromUserSetupSideBar(4)  
    this.router.navigateByUrl('/user-setup/confirmation')
  }

}