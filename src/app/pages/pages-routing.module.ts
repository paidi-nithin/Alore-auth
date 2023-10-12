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
      // {
      //   path: 'billing',
      //   component: BillingComponent,
      //   pathMatch: 'full' 
      // },
      {
        path: 'save-coupon',
        component: SaveCouponComponent,
        pathMatch: 'full' 
      }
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
        component: BillingComponent,
        pathMatch: 'full' 
      }
      
    ]
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagesRoutingModule { }
