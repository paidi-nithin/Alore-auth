import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ICampaignTabs, IHomeSideBar } from '../../dashboard';
import { MatDialog } from '@angular/material/dialog';
import { AddTeammateDialogComponent } from './add-teammate-dialog/add-teammate-dialog.component';
import { AuthService } from 'src/app/service/auth.service';
import { CommonService } from 'src/app/service/common.service';
import { Subscription } from 'rxjs/internal/Subscription';
import { PaymentService } from 'src/app/service/payment.service';
import { TeamLengthExceededPopupComponent } from 'src/app/shared/team-length-exceeded-popup/team-length-exceeded-popup.component';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  userPermission:any;
  subscriptionDetails:any ={};
  private subscription: Subscription | undefined;
  private infosubscription:Subscription|undefined
  subscriptionMsg:any;
  loader:any = true;


  payment = [
    {
      title: "Expected Monthly Cost",
      value:0,
      planName:'',
      NoOfUsers:0
    },
    
    {
      title: "Expected Yearly Cost",
      value: 0,
      planName:'',
      NoOfUsers:0
    },
   
  ]

  tabs: ICampaignTabs[] = [
    {
      label: 'Users',
      icon: '#users',
    },
    // {
    //   label: 'Guests',
    //   icon: '#guest',
    // },
   
    {
      label: 'Approval',
      icon: '#approval',
    },
    {
      label: 'Invites',
      icon: '#guest',
    },
    {
      label: 'Plans',
      icon: '#plans',
    },
    {
      label: 'Billing',
      icon: '#billing',
    },
    
  ];
  activeTab: any = ''

  constructor(
    private dialog: MatDialog,
    private route : Router,
    private authService: AuthService,
    private commonService:CommonService,
    private paymentService:PaymentService
  ) { }

  ngOnInit(): void {
    this.subscription = this.commonService.callingUpdatetab$.subscribe((tab) => {
      this.activeTab = tab
      
    });
    this.infosubscription = this.paymentService.callSubscriptionInfo$.subscribe(() => {
      this.getSubscriptionInfo();
      
    });
    
    this.activeTab = 'Users'


    // this.openAddTeamMateDialog()

    this.getUserrole();
    
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
    this.infosubscription?.unsubscribe()
  }

  getSubscriptionInfo(){
    this.loader = true;
    this.payment  = [
      {
        title: "Expected Monthly Cost",
        value:0,
        planName:'',
        NoOfUsers:0
      },
      
      {
        title: "Expected Yearly Cost",
        value: 0,
        planName:'',
        NoOfUsers:0
      },
     
    ]

    
    this.paymentService.getSubscriptionInfo().subscribe((resp:any) =>{
      this.loader = false;
      if(resp.responseCodeJson.code ==200){
        if(resp.object.status != 'canceled'){
         
          this.subscriptionDetails = resp?.object;
          this.subscriptionMsg = ''
          const amount = parseFloat(this.subscriptionDetails.subscriptionAmount.replace('$', ''));
          this.payment[0].value = amount;
          this.payment[1].value = amount *12;
          this.payment[0].planName = this.subscriptionDetails.planName;
          this.payment[1].planName = this.subscriptionDetails.planName;
          this.payment[0].NoOfUsers =this.subscriptionDetails.noOfUsers;
          this.payment[1].NoOfUsers =this.subscriptionDetails.noOfUsers;
          if(this.subscriptionDetails.status =='trialing'){
            // this.payment.pop()
            this.subscriptionDetails = ''
          this.subscriptionMsg = "Using Trail Plan will charge $1 for saving your card"

          }
        } 
        
        
        else{
          this.subscriptionDetails = ''
          this.subscriptionMsg = "Subscription canceled"

        }
       

        
      } else if(resp.responseCodeJson.code == 409){
        this.subscriptionDetails = '';
        if(this.userPermission !=1){
          this.subscriptionMsg = ''


        } else{
        this.subscriptionMsg = "No subscription Found"


        }
      }

    })
  }

  getUserrole(){
    let token = JSON.parse(localStorage.getItem('usrCompObj') || '').token || ''
    this.authService.getUserRole(token).subscribe((resp: any) => {
      this.getSubscriptionInfo()
      if(resp.responseCodeJson.code == 200){
        this.userPermission = resp.object;
        const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}')
        localStorage.setItem('usrCompObj', JSON.stringify({
                  ...usrCompObj,
                  role:this.userPermission
                }));
        if(this.userPermission !=1){
          this.tabs.pop()
        }
        
        this.commonService.setUserPermission(this.userPermission);
      }
    })
  }

  logout() {
    localStorage.clear()
    this.route.navigateByUrl('')
  }

  

  get breadcrumbData() {
    return [
      {
        name: 'Admin Portal',
        link: '/dashboard',
      },
      {
        name: 'User Management',
        link: '/dashboard'
      },
    ];
  }

  openAddTeamMateDialog() {

    if(this.userPermission ==1){
      const dialog = this.dialog.open(AddTeammateDialogComponent, {
        data: {
       
        },
        backdropClass: 'backdrop-background',
      });

    }
    
  }

  TeamLengthExceeded(){
    const dialog = this.dialog.open(TeamLengthExceededPopupComponent,{
      backdropClass: 'backdrop-background',
      
    })


  }

}
