import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PhNoValidationService {

  constructor(
    private httpClient: HttpClient
  ) { }




  GenerateOtp(number: any): Observable<any> {
    // console.log('data in saveCard: ',data);
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' + token
      )
    };
    return this.httpClient.get(`${environment.backendAPiURl}/phone/validate/generateOTP?number=${number}`, httpOptions);

  }


  verifyOtp(phNo: any, otp: any) {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      })
    };
  
    // Construct the URL with query parameters
    const url = `${environment.backendAPiURl}/user/validateNumber?number=${phNo}&code=${otp}`;
  
    return this.httpClient.post(url, {}, httpOptions);
  }
}
