import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmailVerificationComponent } from './pages/email-verification/email-verification.component';
import { SsoGoogleComponent } from './pages/sso-google/sso-google.component';

const routes: Routes = [
  {
    path: 'emailVerify',
    component: EmailVerificationComponent
  },
  {
    path: 'googleCode',
    component: SsoGoogleComponent
  },
  {
    path: '',
    loadChildren: () => import('./pages/pages.module').then(m => m.PagesModule),
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
