import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

interface ISignInterface {
  email : string
  password : string
}

interface ISignUpInterface {
  email : string
  password : string
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  tempSignUpUser = new BehaviorSubject<any>({});
  onboardingScreen = new BehaviorSubject<boolean>(false);
  signUpConfirmation = new BehaviorSubject<boolean>(false);

  options = {
    headers: new HttpHeaders()
      .set('Content-Type', 'application/x-www-form-urlencoded')
  };
  url : string = 'https://auth.alore.io:8443/auth/realms/master/protocol/openid-connect'

  constructor(
    private httpClient: HttpClient,
  ) { }

  signIn(data : ISignInterface): Observable<any>{
    const payload = new HttpParams()
      .set('client_id', 'Blaze-alore')
      .set('username', data.email)
      .set('password', data.password)
      .set('grant_type', 'password')
      .set('client_secret', environment.loginKey);
      
    return this.httpClient.post(
      'https://auth.alore.io:8443/auth/realms/master/protocol/openid-connect/token', payload.toString(), this.options
    );
  }

  signUp(data : any, tokenHeader : string): Observable<any>{
    const customHeader = {
      headers: new HttpHeaders()
        .set('Authorization', 'Bearer ' + tokenHeader)
    };

    return this.httpClient.post(
      'https://auth.alore.io:8443/auth/admin/realms/master/users', data, customHeader
    );
  }


  validateUser(tokenHeader : string): Observable<any>{
    const customHeader = {
      headers: new HttpHeaders()
        .set('Authorization', 'Bearer ' + btoa(tokenHeader))
    };

    return this.httpClient.get(
      'https://auth.alore.io:9090/user/validateUser', customHeader
    );
  }

  checkDomain(tokenHeader : string): Observable<any>{
    const customHeader = {
      headers: new HttpHeaders()
        .set('Authorization', 'Bearer ' + btoa(tokenHeader))
    };

    return this.httpClient.get(
      'https://auth.alore.io:9090/domain/checkDomain', customHeader
    );
  }

  getApplicationToken(clientId : string): Observable<any>{
    const payload = new HttpParams()
      .set('grant_type', 'client_credentials')
      .set('client_id', clientId)
      .set('client_secret', environment.loginKey)
      .set('scope', 'admin');
      
    return this.httpClient.post(
      'https://auth.alore.io:8443/auth/realms/Master/protocol/openid-connect/token', payload.toString(), this.options
    );
  }

  sendEmailVerification(tokenHeader : string): Observable<any>{
    const customHeader = {
      headers: new HttpHeaders()
        .set('Authorization', 'Bearer ' + btoa(tokenHeader))
    };

    return this.httpClient.get(
      'https://auth.alore.io:9090/user/emailValidation', customHeader
    );
  }

  verifyEmail(id : any): Observable<any>{
    return this.httpClient.get(
      'https://auth.alore.io:9090/user/emailVerify?VerificationId=' + id
    );
  }

  forgotPassword(email : any): Observable<any>{
    return this.httpClient.get(
      'https://auth.alore.io:9090/user/forgetPassword?email=' + email
    );
  }

  submitForgotPassword(id : string, password : string): Observable<any>{
    const payload = {
      id: "string",
      password: "string"
    }
    return this.httpClient.post(
      'https://auth.alore.io:9090/user/forgetPasswordChange', payload
    );
  }

  gmailVerifyCode(code : string): Observable<any>{
    let params = new HttpParams()
      .set('code', code);

    return this.httpClient.post(
      environment.coreBackendUrl + '/social/getcode?' + params, {}
    );
  }

  outlookVerifyCode(code : string): Observable<any>{
    let params = new HttpParams()
      .set('code', code);

    return this.httpClient.post(
      environment.coreBackendUrl + '/outlook/getToken?' + params, {}
    );
  }

  getSignInLink(url: string){
    return this.httpClient.get(
      'https://auth.alore.io:9090/' + url
    );
  }
}
