import { Injectable } from '@angular/core';
import {
  HttpEvent, HttpInterceptor, HttpHandler, HttpRequest, HttpResponse, HttpErrorResponse
} from '@angular/common/http';

import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { CommonService } from '../common.service';
import { NotificationService } from '../notification.service';

/** Pass untouched request through to the next request handler. */
@Injectable()
export class HttpConfigInterceptor implements HttpInterceptor {
  router: any;

  constructor(
    private commonService: CommonService,
    private notificationSerivce: NotificationService
  ){}

  intercept(req: HttpRequest<any>, next: HttpHandler):
    Observable<HttpEvent<any>> {

    
      const authReq = req.clone({
        headers: req.headers.set(
          'Authorization',
          'Bearer ' + JSON.parse(localStorage.getItem('usrCompObj') || '').token || ''
          // 'Content-Type': 'application/json'
        ),
      });

    return next.handle(req).pipe(
        map((event: HttpEvent<any>) => {
            return event;
        }),
        catchError((error: HttpErrorResponse) => {
            if (error.error?.error_description !== 'Invalid user credentials') {
              // localStorage.clear()
            }
            return throwError(error);
        })
    );
  }
}
