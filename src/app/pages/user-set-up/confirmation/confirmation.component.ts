import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommunicationService } from 'src/app/service/communication.service';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';
import { PaymentService } from 'src/app/service/payment.service';
import { UserInfoService } from 'src/app/service/userInfo.service';

@Component({
  selector: 'app-confirmation',
  templateUrl: './confirmation.component.html',
  styleUrls: ['./confirmation.component.scss']
})
export class ConfirmationComponent implements OnInit {
  returnUrl: any;
  token: any;
  userPermission: any;
  confirmloader:any=false
  loader:any = false;
  confirmationList: any[] = [
    { key: 'Full Name', value: '' },
    { key: 'Job Title', value: '' },
    { key: 'Mail Address', value: '' },
    { key: 'Phone Number', value: '' },
    { key: 'Selected Plan', value: '' },
    { key: 'Plan Amount', value: '' },
    { key: 'No.of.Users', value: '' },
    { key: 'Interval', value: '' },
    { key: 'Applied Coupon', value: '' },
    { key: 'Amount Charged', value: '' }
  ];
  subscriptionDetails: any;

  constructor(
    private communicationService: CommunicationService,
    private usrInfoService: UserInfoService,
    private router: Router,
    private paymentService: PaymentService,
    private loginWorkFlowService: LoginWorkflowService
  ) { }

  ngOnInit(): void {
    this.returnUrl = localStorage.getItem('returnUrl') || '';
    this.token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    this.userPermission = JSON.parse(localStorage.getItem('usrCompObj') || '{}').role;
    this.filterConfirmationList();
    this.getUserProfile();
    
  }

  filterConfirmationList() {
    if (this.userPermission !== 1) {
      this.confirmationList = this.confirmationList.filter(item => 
        !['Applied Coupon', 'Amount Charged', 'No.of.Users'].includes(item.key)
      );
    }
  }

  getUserProfile() {
    this.loader = true;
    this.usrInfoService.getUserProfile().subscribe((res: any) => {
      if (res.responseCodeJson.code === 200) {
        const userObject = res.object;
        this.getSubscriptionInfo()
        this.updateConfirmationListWithProfile(userObject);
      }
    });
  }

  updateConfirmationListWithProfile(userObject: any) {
    this.confirmationList = this.confirmationList.map(item => {
      if (item.key === 'Full Name') {
        item.value = `${userObject?.firstName} ${userObject?.lastName}`;
      } else if (item.key === 'Job Title') {
        item.value = userObject?.jobTitle || '';
      } else if (item.key === 'Mail Address') {
        item.value = userObject?.emailId || '';
      } else if (item.key === 'Phone Number') {
        const phoneNumber = userObject?.phoneNumber ? '+' + userObject.phoneNumber : 'NA';
        item.value = phoneNumber;
    }
    else if (item.key === 'Applied Coupon') {
        item.value = userObject?.couponName || '';
      }
      return item;
    });
    this.getUserPlan();
  }

  getUserPlan() {
    this.paymentService.getUserPlan().subscribe((res: any) => {
      const responseCode = res?.responseCodeJson?.code;
      if (responseCode === 200) {
        const planName = res?.object?.planName;
        const planAmount = res.object?.planType === 1 ? res.object?.monthlyPrice : res.object?.yearlyPrice;
        const interval = res.object?.planType === 1 ? 'Monthly' : 'Yearly';

        this.confirmationList = this.confirmationList.map(item => {
          if (item.key === 'Selected Plan') {
            item.value = planName;
          } else if (item.key === 'Plan Amount') {
            item.value = planAmount;
          } else if (item.key === 'Interval') {
            item.value = interval;
          }
          return item;
        });
      }
    });
  }

  getSubscriptionInfo() {
    this.paymentService.getSubscriptionInfo().subscribe((resp: any) => {
      this.loader=false
      if (resp.responseCodeJson.code === 200) {
        this.subscriptionDetails = resp?.object;
        this.updateConfirmationListWithSubscription();
      } else if (resp.responseCodeJson.code === 409) {
        this.subscriptionDetails = '';
      }
    });
  }

  updateConfirmationListWithSubscription() {
    this.confirmationList = this.confirmationList.map(item => {
      if (item.key === 'Interval') {
        item.value = `${this.subscriptionDetails?.interval}`;
      } else if (item.key === 'Amount Charged') {
        item.value = `${this.subscriptionDetails?.subscriptionAmount}`;
      } else if (item.key === 'No.of.Users') {
        item.value = `${this.subscriptionDetails?.noOfUsers}`;
      }
      return item;
    });
  }

  next() {
    this.confirmloader = true;
    if (this.userPermission == 1) {
      this.communicationService.callingDataFromUserSetupSideBar(7,'confirmation');
    } else {
      this.communicationService.callingDataFromUserSetupSideBar(6,'confirmation');
    }

    setTimeout(() => {
     this.confirmloader = false;
    }, 5000);
  }

 
}
