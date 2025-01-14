import { Injectable } from '@angular/core';
import {
  HttpEvent, HttpInterceptor, HttpHandler, HttpRequest, HttpResponse, HttpErrorResponse
} from '@angular/common/http';

import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { CommonService } from '../common.service';
import { NotificationService } from '../notification.service';
import { Router } from '@angular/router';
import { LoginWorkflowService } from '../login-workflow.service';
import { MatDialog } from '@angular/material/dialog';
import { NotificationEnum } from 'src/app/model/notification-enum';

/** Pass untouched request through to the next request handler. */
@Injectable()
export class HttpConfigInterceptor implements HttpInterceptor {
  router: any;


  constructor(
    private commonService: CommonService,
    private notificationSerivce: NotificationService,
    private route: Router,
    private loginService:LoginWorkflowService,
    private matDialog: MatDialog
  ){}

  ngOnInit():void{

    // localStorage.setItem('usrCompObj','');
    // localStorage.setItem('token','');
  }


  intercept(req: HttpRequest<any>, next: HttpHandler):
    Observable<HttpEvent<any>> {
      // console.log("local: ",localStorage.getItem('usrCompObj'))
      if(!localStorage.getItem('usrCompObj') || localStorage.getItem('usrCompObj')?.trim()==""){
        // console.log("inside if")
        localStorage.setItem('usrCompObj','{}');
      }
      const usrObj = JSON.parse(localStorage.getItem('usrCompObj') || '');
      // console.log(usrObj);
      
      const token = JSON.parse(localStorage.getItem('usrCompObj') || '').token;
      // console.log(token)
      const authReq = req.clone({
        headers: req.headers.set(
          'Authorization',
          'Bearer ' + token || '',
          // 'Content-Type': 'application/json'
        ),
      });

    return next.handle(req).pipe(
        map((event: HttpEvent<any>) => {
            return event;
        }),
        catchError((error: HttpErrorResponse) => {
          this.matDialog.closeAll();
          if (error?.error?.status === 403  || error?.error?.error === 'Forbidden') {
            const returnUrl = localStorage.getItem('returnUrl') || '';
            if (returnUrl != '' && returnUrl) {
              this.route.navigateByUrl(`/?returnto=${returnUrl}`);
            } else {
              this.route.navigate(['']);
            }
            const selectedPlanData = localStorage.getItem('SelectedPlanData');
            if (window && (window as any).fcWidget) {
              (window as any).fcWidget.user.clear();
            }
            localStorage.clear();
            if (selectedPlanData) {
              const parsed_data = JSON.parse(selectedPlanData)
              localStorage.setItem('SelectedPlanData', JSON.stringify(parsed_data));
            }
          } else if (error?.status == 500) {
            this.notificationSerivce.addNotification(
              'Something went wrong. Please raise a support request.',
              'error',
              NotificationEnum.DANGER
            );
          }
            return throwError(error);
        })
    );
  }
}
