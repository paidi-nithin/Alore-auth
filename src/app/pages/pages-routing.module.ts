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

const routes: Routes = [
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
      // {
      //   path: 'uploader',
      //   component: FileUploaderComponent,
      // },
      {
        path: 'team-invite',
        component: TeamInviteComponent
      },
      {
        path: 'user-approval',
        component: UserApprovalComponent
      },
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagesRoutingModule {}
