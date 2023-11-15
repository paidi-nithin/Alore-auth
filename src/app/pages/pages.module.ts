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
import { UserProfileComponent } from './user-profile/user-profile.component';
import { UserInfoComponent } from './user-profile/user-info/user-info.component';
import { EditPersonalDetailsDialogComponent } from './user-profile/user-info/edit-personal-details-dialog/edit-personal-details-dialog.component';
import { PersonalFieldComponent } from './user-profile/user-info/edit-personal-details-dialog/personal-field/personal-field.component';
import { CompanyFieldComponent } from './user-profile/user-info/edit-personal-details-dialog/company-field/company-field.component';
import { SocialFieldComponent } from './user-profile/user-info/edit-personal-details-dialog/social-field/social-field.component';
import { TimezoneFieldComponent } from './user-profile/user-info/edit-personal-details-dialog/timezone-field/timezone-field.component';
import { ContactFieldComponent } from './user-profile/user-info/edit-personal-details-dialog/contact-field/contact-field.component';
import { UserSecurityComponent } from './user-profile/user-security/user-security.component';
import { UserActivityComponent } from './user-profile/user-activity/user-activity.component';
import { ChangePasswordDialogComponent } from './user-profile/user-security/change-password-dialog/change-password-dialog.component';
import { AddProfileImageDialogComponent } from './user-profile/user-info/add-profile-image-dialog/add-profile-image-dialog.component';
import { AddTeammateDialogComponent } from './dashboard/add-teammate-dialog/add-teammate-dialog.component';
import { AddEmailForgotPasswordComponent } from './forgot-password/add-email-forgot-password/add-email-forgot-password.component';
import { BillingComponent } from './billing/billing.component';
import { BillingAddressComponent } from './billing/billing-address/billing-address.component';
import { NgxStripeModule } from 'ngx-stripe';
import { environment } from 'src/environments/environment';
import { SaveCouponComponent } from './update-profile/save-coupon/save-coupon.component';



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

   
    UserProfileComponent,
    UserInfoComponent,
    EditPersonalDetailsDialogComponent,
    PersonalFieldComponent,
    CompanyFieldComponent,
    SocialFieldComponent,
    TimezoneFieldComponent,
    ContactFieldComponent,
    UserSecurityComponent,
    UserActivityComponent,
    ChangePasswordDialogComponent,
    AddProfileImageDialogComponent,
    AddTeammateDialogComponent,
    AddEmailForgotPasswordComponent,
    BillingComponent,
    BillingAddressComponent,
    SaveCouponComponent,
   

  ],
  imports: [
    CommonModule,
    PagesRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
    // NgxStripeModule.forRoot(environment.stripe.publicKey)
    // NgxStripeModule.forRoot('pk_test_51NqZuNSDASwkNcp93EBxTRegmtcyy76S040rF0OFVmKmOV8DJ76NWRfDQe148dnaH1HN9xBhSgR3Bx0BFQSHHU0i00rvzQRIf4')
    // NgxStripeModule.forRoot('pk_test_ZAzvBzXQqiehRZqWP2oMl1UU00TZF7OcPV')
    NgxStripeModule.forRoot('pk_live_ZTTQOkPlDjZhyokyzMJtRVoX00aQi5gXgV')
   
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpConfigInterceptor,
      multi: true
    }
  ]
})
export class PagesModule { }
