import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PagesRoutingModule } from './pages-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SignInComponent } from './sign-in/sign-in.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { EmailVerificationComponent } from './email-verification/email-verification.component';
import { TeamInviteComponent } from './team-invite/team-invite.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { SharedModule } from '../shared/shared.module';
import { SignUpConfirmationComponent } from './sign-up-confirmation/sign-up-confirmation.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { InviteUserComponent } from './team-invite/invite-user/invite-user.component';
import { InviteEmailComponent } from './team-invite/invite-email/invite-email.component';
import { SsoGoogleComponent } from './sso-google/sso-google.component';
import { SsoMicrosoftComponent } from './sso-microsoft/sso-microsoft.component';
import { UserApprovalComponent } from './user-approval/user-approval.component';
import { TermsOfServiceComponent } from './terms-of-service/terms-of-service.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { SuccessResetPasswordComponent } from './forgot-password/success-reset-password/success-reset-password.component';
import { RequestApprovalComponent } from './request-approval/request-approval.component';
import { AcceptInvitationComponent } from './accept-invitation/accept-invitation.component';
import { SignUpConfirmationEmailComponent } from './sign-up-confirmation-email/sign-up-confirmation-email.component';
import { BreadcrumbComponent } from './breadcrumb/breadcrumb.component';
import { UserDashboardDataComponent } from './dashboard/user-dashboard-data/user-dashboard-data.component';
import { GuestDashboardDataComponent } from './dashboard/guest-dashboard-data/guest-dashboard-data.component';
import { ApprovalDashboardDataComponent } from './dashboard/approval-dashboard-data/approval-dashboard-data.component';
import { BillingDashboardDataComponent } from './dashboard/billing-dashboard-data/billing-dashboard-data.component';
import { InvitesDashboardDataComponent } from './dashboard/invites-dashboard-data/invites-dashboard-data.component';
import { UserDashboardFormComponent } from './dashboard/user-dashboard-data/user-dashboard-form/user-dashboard-form.component';
import { UpdateProfileComponent } from './update-profile/update-profile.component';
import { FileUploaderComponent } from './file-uploader/file-uploader.component';
import { ToastNotificationComponent } from './toast-notification/toast-notification.component';
import { ToastNotificationItemComponent } from './toast-notification/toast-notification-item/toast-notification-item.component';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { HttpConfigInterceptor } from '../service/interceptor/http-interceptor';

@NgModule({
  declarations: [
    SignInComponent,
    SignUpComponent,
    EmailVerificationComponent,
    TeamInviteComponent,
    DashboardComponent,
    SignUpConfirmationComponent,
    ForgotPasswordComponent,
    InviteUserComponent,
    InviteEmailComponent,
    SsoGoogleComponent,
    SsoMicrosoftComponent,
    UserApprovalComponent,
    TermsOfServiceComponent,
    PrivacyPolicyComponent,
    SuccessResetPasswordComponent,
    RequestApprovalComponent,
    AcceptInvitationComponent,
    SignUpConfirmationEmailComponent,
    BreadcrumbComponent,
    UserDashboardDataComponent,
    GuestDashboardDataComponent,
    BillingDashboardDataComponent,
    ApprovalDashboardDataComponent,
    InvitesDashboardDataComponent,
    UserDashboardFormComponent,
    UpdateProfileComponent,
    FileUploaderComponent,
    ToastNotificationComponent,
    ToastNotificationItemComponent,
  ],
  imports: [
    CommonModule,
    PagesRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpConfigInterceptor,
      multi: true
    }
  ],
})
export class PagesModule { }
