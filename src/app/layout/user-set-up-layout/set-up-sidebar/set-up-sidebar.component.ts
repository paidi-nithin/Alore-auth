import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from 'src/app/service/auth.service';
import { CommonService } from 'src/app/service/common.service';
import { CommunicationService } from 'src/app/service/communication.service';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';
import { UserSettingService } from 'src/app/service/user-setting.service';
import { UserInfoService } from 'src/app/service/userInfo.service';

@Component({
  selector: 'app-set-up-sidebar',
  templateUrl: './set-up-sidebar.component.html',
  styleUrls: ['./set-up-sidebar.component.scss']
})
export class SetUpSidebarComponent implements OnInit, OnDestroy {
  userpermission: any;
  loader:any =false;
  iterations = Array(6).fill(0);

  stepsList: any = [
    {
      name: 'Create Account',
      completed: true,
      selected: false
    },
    {
      name: 'Update personal information',
      completed: false,
      selected: true
    },
    {
      name: 'Validate Phone number',
      completed: false,
      selected: false

    },
    {
      name: 'Select Plan',
      completed: false,
      selected: false
    },
    // {
    //   name: 'Active plan',
    //   completed: false,
    //   selected: false

    // },
    {
      name: 'Validate Card Details',
      completed: false,
      selected: false
    },
    // {
    //   name: 'Verify Documents',
    //   completed: false,
    //   selected: false
    // },
    {
      name: 'Confirmation',
      completed: false,
      selected: false
    },


  ]
  setupsidebarsubscription: Subscription | any
  userPermissionSubscription: Subscription | any
  returnUrl: any;
  token: any;
  userPermission: any;
  constructor(
    private router: Router,
    private communicationService: CommunicationService,
    private authService: AuthService,
    private userSettingService: UserSettingService,
    private usrInfoService: UserInfoService,
    private loginWorkFlowService: LoginWorkflowService
  ) { }


  ngOnInit(): void {

    this.setupsidebarsubscription = this.communicationService.calllDataFromUserSetUpSidebarObservable$.subscribe((res: any) => {
      if (res) {
        console.log('res',res)
        this.StatusChange(res.data,res.source)
      }
    })




    // const treeDataString = localStorage.getItem('setUpSideBar');
    // if (treeDataString) {
    //   const treeData = JSON.parse(treeDataString);
    //   this.stepsList = treeData
    // }
    this.getUserRole()
    this.returnUrl = localStorage.getItem('returnUrl') || '';
    this.token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    // this.userPermission = JSON.parse(localStorage.getItem('usrCompObj') || '{}').role;
   

  }


  getUserProfile() {
    this.loader = true;
    this.usrInfoService.getUserProfile().subscribe((res: any) => {
      this.loader = false;
      if (res.responseCodeJson.code == 200) {

        var onboardStep = res.object.onboardStep
        if (this.userpermission != 1) {
          switch (onboardStep + 1) {
            case 0:
              this.router.navigateByUrl('/user-setup')
              break;
            case 1:
              this.router.navigateByUrl('/user-setup')
              break;
            case 2:
              this.router.navigateByUrl('/user-setup')
              break;
            case 3:
              this.router.navigateByUrl('/user-setup/ph-no-validation')
              break;
            case 4:
              this.router.navigateByUrl('/user-setup/select-plan');

              break;
            case 5:
              this.router.navigateByUrl('/user-setup/confirmation');
              break;
            case 6:
              this.router.navigateByUrl('/user-setup/confirmation');
              break;

          }
          
          this.stepsList.forEach((step: any, index: any) => {
            if (onboardStep != 0 && onboardStep == index) {
              step.selected = true
              step.completed = false
            } else {
              step.selected = false;
            }

          });
          if(onboardStep ==0){
            this.stepsList[0].selected = false

          }

        } else {
          this.StepForSuperAdmins(onboardStep)
        }




        // this.addtickbox for the previous steps

        this.checkTheBoxes(res.object.onboardStep)


        // localStorage.setItem('setUpSideBar', JSON.stringify(this.stepsList));


        // redirectTorespectiveStep

      }

    })
  }


  StepForSuperAdmins(onboardStep: any) {
    switch (onboardStep + 1) {
      case 1:
        this.router.navigateByUrl('/user-setup')
        break;
      case 2:
        this.router.navigateByUrl('/user-setup')
        break;
      case 3:
        this.router.navigateByUrl('/user-setup/ph-no-validation')
        break;
      case 4:
        this.router.navigateByUrl('/user-setup/select-plan');

        break;
      case 5:
        this.router.navigateByUrl('/user-setup/validate-card');
        break;
      case 6:
        this.router.navigateByUrl('/user-setup/confirmation');
        break;
    }
    this.stepsList.forEach((step: any, index: any) => {

      if (onboardStep == index && onboardStep != 0) {
        step.selected = true;
        step.completed = false;

      } else {
        if(onboardStep ==0){
          this.stepsList[0].completed = true;
          this.stepsList[0].selected = false

        } else{
        step.selected = false;
        }
      }

    });

    if(onboardStep ==0){
      this.stepsList[0].selected = false
    }



  }

  checkTheBoxes(stepIndex: number) {

    for (let i = 0; i <= stepIndex - 1; i++) {

      this.stepsList[i].completed = true;



    }
  }


  StatusChange(tabindex: any,source:any) {
    this.updateOnboardStep(tabindex,source)
    // this.stepsList.forEach((step: any,index:any) => {
    //   if(tabindex == index){
    //     step.completed = true
    //     step.selected = false
    //   }
    //   if(index == tabindex+1){
    //     if(step.completed == false){
    //       step.selected = true
    //     }

    //   } else{
    //     step.selected = false;
    //   }
    // });


    // localStorage.setItem('setUpSideBar', JSON.stringify(this.stepsList));

  }

  updateOnboardStep(index: any,source:any) {
    this.userSettingService.UpdateOnboardStep(index).subscribe((res: any) => {
      this.getUserProfile()
      if(source && source == "confirmation"){
        this.redirectToProduct()
      }
    })
  }

  redirectToProduct() {
    // if (this.returnUrl == 'campaign.alore.io' || this.returnUrl == 'blaze.alore.io') {
    //   this.loginWorkFlowService.validateUser(
    //     this.token,
    //     this.returnUrl
    //   );
      
    // } else {
    //   this.router.navigateByUrl('/dashboard');
    // }

    this.router.navigateByUrl('/user-organization-info')
  }

  getUserRole() {
    this.userpermission = JSON.parse(localStorage.getItem('usrCompObj') || '{}').role;
    if (this.userpermission != 1) {
      this.stepsList = this.stepsList.filter((step: any) => step.name !== 'Validate Card Details' );
    } else {
      this.stepsList = this.stepsList.filter((step: any) => step.name != 'Active plan');


    }
    this.getUserProfile()
  }






  ngOnDestroy(): void {
    this.setupsidebarsubscription?.unsubscribe()
    this.userPermissionSubscription?.unsubscribe()
  }



  goto(item: any): void {
    this.stepsList.forEach((step: any) => {
      if (step.name != 'Create Account') {
        if (step.completed == false) {
          step.selected = step.name === item.name;
        }
      }
    });
    // localStorage.setItem('setUpSideBar', JSON.stringify(this.stepsList));


    switch (item.name) {
      case 'Create Account':
        this.router.navigateByUrl('/user-setup')
        break;
      case 'Update personal information':
        this.router.navigateByUrl('/user-setup')
        break;
      case 'Validate Phone number':
        this.router.navigateByUrl('/user-setup/ph-no-validation')
        break;
      case 'Validate Card Details':
        this.router.navigateByUrl('/user-setup/validate-card');
        break;
      case 'Select Plan':
        this.router.navigateByUrl('/user-setup/select-plan');
        break;
      case 'Verify Documents':
        this.router.navigateByUrl('/user-setup/confirmation');
        break;
      case 'Confirmation':
        this.router.navigateByUrl('/user-setup/confirmation');
        break;
      case 'Active plan':
        this.router.navigateByUrl('/user-setup/select-plan');
        break;

    }
  }

}
