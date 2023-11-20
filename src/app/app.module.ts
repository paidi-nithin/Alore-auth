import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { LoginLayoutComponent } from './layout/login-layout/login-layout.component';
import { SharedModule } from './shared/shared.module';
import { DashboardLayoutComponent } from './layout/dashboard-layout/dashboard-layout.component';
import { HttpConfigInterceptor } from './service/interceptor/http-interceptor';
import { SideMenuComponent } from './layout/side-menu/side-menu.component';
import { SideTreeStructureComponent } from './layout/side-tree-structure/side-tree-structure.component';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { LoginWorkflowService } from './service/login-workflow.service';
import { SaveCouponComponent } from './pages/update-profile/save-coupon/save-coupon.component';
import { BillingAddressComponent } from './pages/billing/billing-address/billing-address.component';


@NgModule({
  declarations: [
    AppComponent,
    LoginLayoutComponent,
    DashboardLayoutComponent,
    SideMenuComponent,
    SideTreeStructureComponent,
    // SaveCouponComponent,
    // BillingAddressComponent,
     

  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    HttpClientModule,
    AppRoutingModule,
    SharedModule,
    MatDialogModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpConfigInterceptor,
      multi: true
    },
    // LoginWorkflowService,
    // SaveCouponComponent,
    // BillingAddressComponent,
  ],
  bootstrap: [AppComponent],
  // entryComponents: [
  //   SaveCouponComponent,
  //   BillingAddressComponent, // Components that are not referenced in any template
  //   // ...
  // ],
})
export class AppModule { }
