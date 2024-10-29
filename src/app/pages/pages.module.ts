import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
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
import { UserDashboardDeleteFormComponent } from './dashboard/user-dashboard-data/user-dashboard-delete-form/user-dashboard-delete-form.component';
import { RedirectionDetialsComponent } from './billing/redirection-detials/redirection-detials.component';
import { BillingSubsciptionInfoComponent } from './billing-subsciption-info/billing-subsciption-info.component';
import { TableLoaderComponent } from './table-loader/table-loader.component';
import { CardDetailsComponent } from './billing/card-details/card-details.component';
import { CancelSubscriptionConfirmationComponent } from './billing-subsciption-info/cancel-subscription-confirmation/cancel-subscription-confirmation.component';
import { ProductUpdatesComponent } from './dashboard/product-updates/product-updates.component';
import { AlertsComponent } from './dashboard/alerts/alerts.component';
import { DomainsInUseComponent } from './dashboard/domains-in-use/domains-in-use.component';
import { StatsComponent } from './dashboard/stats/stats.component';
import { BillingWithoutSubscriptionComponent } from './billing-without-subscription/billing-without-subscription.component';
import { SideMenuComponent } from '../layout/side-menu/side-menu.component';
import { UserSetUpComponent } from './user-set-up/user-set-up.component';
import { ValidatePhNoComponent } from './user-set-up/validate-ph-no/validate-ph-no.component';
import { NgxIntlTelInputModule } from 'ngx-intl-tel-input';
import { ValidateCardDetailsComponent } from './user-set-up/validate-card-details/validate-card-details.component';
import { PlansComponent } from './user-set-up/plans/plans.component';
import { UnderDevelopementSectionComponent } from './under-developement-section/under-developement-section.component';
import { VerifyDocumentsComponent } from './user-set-up/verify-documents/verify-documents.component';
import { ConfirmationComponent } from './user-set-up/confirmation/confirmation.component';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { ActivePlanComponent } from './user-set-up/active-plan/active-plan.component';
import { OrganizationInfoComponent } from './user-set-up/organization-info/organization-info.component';
import { ProductsComponent } from './user-set-up/products/products.component';
import { UserapprovalsdashboarddataComponent } from './dashboard/userapprovalsdashboarddata/userapprovalsdashboarddata.component';
import { ErrorScreenComponent } from './error-screen/error-screen.component';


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
    UserDashboardDeleteFormComponent,
    RedirectionDetialsComponent,
    BillingSubsciptionInfoComponent,
    TableLoaderComponent,
    CardDetailsComponent,
    CancelSubscriptionConfirmationComponent,
    ProductUpdatesComponent,
    AlertsComponent,
    DomainsInUseComponent,
    StatsComponent,
    BillingWithoutSubscriptionComponent,
    UserSetUpComponent,
    ValidatePhNoComponent,
    ValidateCardDetailsComponent,
    PlansComponent,
    UnderDevelopementSectionComponent,
    VerifyDocumentsComponent,
    ConfirmationComponent,
    ActivePlanComponent,
    OrganizationInfoComponent,
    ProductsComponent,
    UserapprovalsdashboarddataComponent,
    ErrorScreenComponent,

    
   

  ],
  imports: [
    CommonModule,
    PagesRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
    NgxIntlTelInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    
    
    
    NgxStripeModule.forRoot(environment.stripe.publicKey),
   
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpConfigInterceptor,
      multi: true
    }
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class PagesModule { }
