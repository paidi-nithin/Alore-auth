import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginLayoutComponent } from '../layout/login-layout/login-layout.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { FileUploaderComponent } from '../shared/file-uploader/file-uploader.component';
import { SignInComponent } from './sign-in/sign-in.component';
import { SignUpConfirmationComponent } from './sign-up-confirmation/sign-up-confirmation.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { TeamInviteComponent } from './team-invite/team-invite.component';
import { UserApprovalComponent } from './user-approval/user-approval.component';
import { SuccessResetPasswordComponent } from './forgot-password/success-reset-password/success-reset-password.component';
import { DashboardLayoutComponent } from '../layout/dashboard-layout/dashboard-layout.component';
import { RequestApprovalComponent } from './request-approval/request-approval.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AuthGuard } from '../service/auth-guard.guard';
import { SignUpConfirmationEmailComponent } from './sign-up-confirmation-email/sign-up-confirmation-email.component';
import { UpdateProfileComponent } from './update-profile/update-profile.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { SideMenuComponent } from '../layout/side-menu/side-menu.component';
import { BillingComponent } from './billing/billing.component';
import { SaveCouponComponent } from './update-profile/save-coupon/save-coupon.component';
import { BillingSubsciptionInfoComponent } from './billing-subsciption-info/billing-subsciption-info.component';
import { ProductUpdatesComponent } from './dashboard/product-updates/product-updates.component';
import { AlertsComponent } from './dashboard/alerts/alerts.component';
import { DomainsInUseComponent } from './dashboard/domains-in-use/domains-in-use.component';
import { StatsComponent } from './dashboard/stats/stats.component';
import { BillingWithoutSubscriptionComponent } from './billing-without-subscription/billing-without-subscription.component';
import { UserSetUpLayoutComponent } from '../layout/user-set-up-layout/user-set-up-layout.component';
import { UserSetUpComponent } from './user-set-up/user-set-up.component';
import { ValidatePhNoComponent } from './user-set-up/validate-ph-no/validate-ph-no.component';
import { ValidateCardDetailsComponent } from './user-set-up/validate-card-details/validate-card-details.component';
import { PlansComponent } from './user-set-up/plans/plans.component';
import { VerifyDocumentsComponent } from './user-set-up/verify-documents/verify-documents.component';
import { ConfirmationComponent } from './user-set-up/confirmation/confirmation.component';
import { ActivePlanComponent } from './user-set-up/active-plan/active-plan.component';
import { InvitesDashboardDataComponent } from './dashboard/invites-dashboard-data/invites-dashboard-data.component';
import { OrganizationInfoComponent } from './user-set-up/organization-info/organization-info.component';
import { UserDetailsCollectionLayoutComponent } from '../layout/user-details-collection-layout/user-details-collection-layout.component';
import { ProductsComponent } from './user-set-up/products/products.component';
import { UserapprovalsdashboarddataComponent } from './dashboard/userapprovalsdashboarddata/userapprovalsdashboarddata.component';
import { ErrorScreenComponent } from './error-screen/error-screen.component';

const routes: Routes = [
  {
    path: 'dashboard',
    component: DashboardLayoutComponent,
    children: [
      {
        path: '',
        canActivate: [AuthGuard],
        component: DashboardComponent
      },
      {
        path: 'plans',
        canActivate: [AuthGuard],
        component: BillingComponent
      },
      {
        path: 'billing-page',
        canActivate: [AuthGuard],
        component: BillingSubsciptionInfoComponent
      },
      {
        path:'product-updates',
        component:ProductUpdatesComponent
      },
      {
        path:'alerts',
        component:AlertsComponent
      }
      ,{
        path:'domains-in-use',
        component :DomainsInUseComponent
      },
      {
        path:'stats',
        component :StatsComponent
      },
      {
        path:'invites',
        component:InvitesDashboardDataComponent
      },
      {
        path:'user-approvals',
        component:UserapprovalsdashboarddataComponent
      }
     
     
    ]
  },
  
  {
    path: '',
    component: LoginLayoutComponent,
    children: [
      {
        path: '',
        component: SignInComponent,
      },
      {
        path: 'sign-up',
        component: SignUpComponent,
      },
      {
        path: 'forgetPassword',
        component: ForgotPasswordComponent
      },
      {
        path: 'forgetPassword/success',
        component: SuccessResetPasswordComponent
      },
      {
        path: 'sign-up-confirmation',
        component: SignUpConfirmationComponent,
      },
      {
        path: 'sign-up-confirmation-email',
        component: SignUpConfirmationEmailComponent,
      },
      {
        path: 'team-invite',
        canActivate: [AuthGuard],
        component: TeamInviteComponent
      },
      {
        path: 'user-approval',
        canActivate: [AuthGuard],
        component: UserApprovalComponent
      },
      {
        path: 'request-approval',
        canActivate: [AuthGuard],
        component: RequestApprovalComponent
      },
      {
        path: 'update',
        canActivate: [AuthGuard],
        component: UpdateProfileComponent
      },
      {
        path: 'billing',
        component: BillingWithoutSubscriptionComponent,
        
      },
      {
        path: 'save-coupon',
        component: SaveCouponComponent,
        pathMatch: 'full' 
      },
     
      ]
  },
  {
    path: '',
    component: DashboardLayoutComponent,
    children: [
      {
        path: 'userProfile',
        component: UserProfileComponent,
        pathMatch: 'full' 
      },
      {
        path: 'billing',
        component: BillingWithoutSubscriptionComponent,
        pathMatch: 'full' 
      }
      
    ]
  },
  {
    path:'user-setup',
    component :UserSetUpLayoutComponent,
    children:[
      {
        path: '',
        component: UserSetUpComponent
      },
      {
        path:'ph-no-validation',
        component:ValidatePhNoComponent
      },
      {
        path:'validate-card',
        component:ValidateCardDetailsComponent
      },
      {
        path:'select-plan',
        component: PlansComponent
      },
      {
        path:'active-plan',
        component:ActivePlanComponent

      },
      {
        path :'verify-documents',
        component:VerifyDocumentsComponent
      },
      {
        path :'confirmation',
        component:ConfirmationComponent
      }
      
    ]

  },
  {
    path:'user-organization-info',
    component :UserDetailsCollectionLayoutComponent,
    children:[
      {
        path:'',
        component:OrganizationInfoComponent

      },
      {
        path:'explore',
        component:ProductsComponent
      }
      
     
      
    ]

  },

  {
    path: '500',
    component:ErrorScreenComponent

  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagesRoutingModule { }
