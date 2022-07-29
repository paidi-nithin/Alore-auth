import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AcceptInvitationComponent } from './pages/accept-invitation/accept-invitation.component';
import { EmailVerificationComponent } from './pages/email-verification/email-verification.component';
import { PrivacyPolicyComponent } from './pages/privacy-policy/privacy-policy.component';
import { SsoGoogleComponent } from './pages/sso-google/sso-google.component';
import { SsoMicrosoftComponent } from './pages/sso-microsoft/sso-microsoft.component';
import { TermsOfServiceComponent } from './pages/terms-of-service/terms-of-service.component';

const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./pages/pages.module').then((m) => m.PagesModule),
    // canActivate: [AuthGuard],
  },
  {
    path: 'emailVerify',
    component: EmailVerificationComponent,
  },
  {
    path: 'googleCode',
    component: SsoGoogleComponent
  },
  {
    path: 'outlookCode',
    component: SsoMicrosoftComponent,
  },
  {
    path: 'invitation',
    component: AcceptInvitationComponent
  },
  {
    path: 'terms-of-service',
    component: TermsOfServiceComponent,
  },
  {
    path: 'privacy-policy',
    component: PrivacyPolicyComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
