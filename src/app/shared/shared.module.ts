import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatSidenavModule } from '@angular/material/sidenav';
import { MatTreeModule } from '@angular/material/tree';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSelectModule } from '@angular/material/select';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatRadioModule } from '@angular/material/radio';
import { MatSliderModule } from '@angular/material/slider';
import { MatBadgeModule } from '@angular/material/badge';
import { MatNativeDateModule } from '@angular/material/core';
import { SsoSectionComponent } from './sso-section/sso-section.component';
import { FileUploaderComponent } from './file-uploader/file-uploader.component';
import { AlertModalComponent } from './alert-modal/alert-modal.component';
import { ToastNotificationComponent } from './toast-notification/toast-notification.component';
import { ToastNotificationItemComponent } from './toast-notification/toast-notification-item/toast-notification-item.component';
import { AlertComponent } from './alert/alert.component';
import { DashboardNoticiationsComponent } from './dashboard-noticiations/dashboard-noticiations.component';
import { DashboardNoticicationItemComponent } from './dashboard-noticiations/dashboard-noticication-item/dashboard-noticication-item.component';
import { TeamLengthExceededPopupComponent } from './team-length-exceeded-popup/team-length-exceeded-popup.component';
import { UserSetupNotificationsComponent } from './user-setup-notifications/user-setup-notifications.component';
import { UserSetupNotificationItemComponent } from './user-setup-notifications/user-setup-notification-item/user-setup-notification-item.component';
let materialModule = [
  MatSidenavModule,
  MatTreeModule,
  MatIconModule,
  MatFormFieldModule,
  MatInputModule,
  MatCheckboxModule,
  MatSliderModule,
  MatButtonModule,
  MatMenuModule,
  MatDialogModule,
  MatProgressBarModule,
  MatProgressSpinnerModule,
  MatChipsModule,
  MatAutocompleteModule,
  MatTooltipModule,
  MatSelectModule,
  
  MatDatepickerModule,
  MatNativeDateModule,
  MatRadioModule,
  MatBadgeModule,
];

let component = [
  SsoSectionComponent,
  FileUploaderComponent,
  ToastNotificationComponent,
  AlertComponent,
  DashboardNoticiationsComponent,
  DashboardNoticicationItemComponent,
  ToastNotificationItemComponent,
  UserSetupNotificationsComponent
];

@NgModule({
  declarations: [...component, AlertModalComponent, TeamLengthExceededPopupComponent, UserSetupNotificationsComponent, UserSetupNotificationItemComponent],
  imports: [...materialModule, CommonModule],
  exports: [...materialModule, ...component],
})
export class SharedModule {}
