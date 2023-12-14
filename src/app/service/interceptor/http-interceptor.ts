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
            if (error.error?.error_description !== 'Invalid user credentials') {             
              // localStorage.clear();              
            }
            return throwError(error);
        })
    );
  }
}
