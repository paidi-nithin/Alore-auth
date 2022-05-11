import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

interface ISignInterface {
  email: string;
  password: string;
}

interface ISignUpInterface {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  tempSignUpUser = new BehaviorSubject<any>({});
  onboardingScreen = new BehaviorSubject<boolean>(false);
  signUpConfirmation = new BehaviorSubject<boolean>(false);

  options = {
    headers: new HttpHeaders().set(
      'Content-Type',
      'application/x-www-form-urlencoded'
    ),
  };
  url: string =
    'https://auth.alore.io:8443/auth/realms/master/protocol/openid-connect';

  constructor(private httpClient: HttpClient) {}

  signIn(data: ISignInterface): Observable<any> {
    const payload = new HttpParams()
      .set('client_id', 'Blaze-alore')
      .set('username', data.email)
      .set('password', data.password)
      .set('grant_type', 'password')
      .set('client_secret', environment.loginKey);

    return this.httpClient.post(
      'https://auth.alore.io:8443/auth/realms/master/protocol/openid-connect/token',
      payload.toString(),
      this.options
    );
  }

  signUp(data: any, tokenHeader: string): Observable<any> {
    const customHeader = {
      headers: new HttpHeaders().set('Authorization', 'Bearer ' + tokenHeader),
    };

    return this.httpClient.post(
      'https://auth.alore.io:8443/auth/admin/realms/master/users',
      data,
      customHeader
    );
  }

  validateUser(tokenHeader: string): Observable<any> {
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' + btoa(tokenHeader)
      ),
    };

    return this.httpClient.get(
      'https://auth.alore.io:9090/user/validateUser',
      customHeader
    );
  }

  checkDomain(tokenHeader: string): Observable<any> {
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' + btoa(tokenHeader)
      ),
    };

    return this.httpClient.get(
      'https://auth.alore.io:9090/domain/checkDomain',
      customHeader
    );
  }

  getApplicationToken(clientId: string): Observable<any> {
    const payload = new HttpParams()
      .set('grant_type', 'client_credentials')
      .set('client_id', clientId)
      .set('client_secret', environment.loginKey)
      .set('scope', 'admin');

    return this.httpClient.post(
      'https://auth.alore.io:8443/auth/realms/Master/protocol/openid-connect/token',
      payload.toString(),
      this.options
    );
  }

  sendEmailVerification(tokenHeader: string): Observable<any> {
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' + btoa(tokenHeader)
      ),
    };

    return this.httpClient.get(
      'https://auth.alore.io:9090/user/emailValidation',
      customHeader
    );
  }

  verifyEmail(id: any): Observable<any> {
    return this.httpClient.get(
      'https://auth.alore.io:9090/user/emailVerify?VerificationId=' + id
    );
  }

  forgotPassword(email: any): Observable<any> {
    return this.httpClient.get(
      'https://auth.alore.io:9090/user/forgetPassword?email=' + email
    );
  }

  submitForgotPassword(id: string, password: string): Observable<any> {
    const payload = {
      id: 'string',
      password: 'string',
    };
    return this.httpClient.post(
      'https://auth.alore.io:9090/user/forgetPasswordChange',
      payload
    );
  }

  sendInvitaionEmail(
    userId: any,
    companyId: any,
    tokenHeader: string
  ): Observable<any> {
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
          btoa(
            'eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICJJdEVxa1Z0VmpKdjJNeHZwNWloNS1BQ2FvR3luZ3A5SDNsaG9oUWxMaHBjIn0.eyJleHAiOjE2NTI2MDM1MDMsImlhdCI6MTY1MjE3MTUwMywianRpIjoiMTdiZGE1ZWEtN2ZiYS00NDhhLThkYjYtNDgxZWMyNDk2MmZjIiwiaXNzIjoiaHR0cHM6Ly9hdXRoLmFsb3JlLmlvOjg0NDMvYXV0aC9yZWFsbXMvbWFzdGVyIiwiYXVkIjoiYWNjb3VudCIsInN1YiI6ImYwNDJiYmUxLWM5MmItNDIxYi1hMjhhLWM2ZjViMjg3YmJkYyIsInR5cCI6IkJlYXJlciIsImF6cCI6IkJsYXplLWFsb3JlIiwic2Vzc2lvbl9zdGF0ZSI6IjY4OTk4NDlkLWQ2MDEtNDdjNy1iMTdjLTUxMDAzZjNhZTQxNyIsImFjciI6IjEiLCJhbGxvd2VkLW9yaWdpbnMiOlsiIiwiKiJdLCJyZWFsbV9hY2Nlc3MiOnsicm9sZXMiOlsiZGVmYXVsdC1yb2xlcy1tYXN0ZXIiLCJvZmZsaW5lX2FjY2VzcyIsInVtYV9hdXRob3JpemF0aW9uIl19LCJyZXNvdXJjZV9hY2Nlc3MiOnsiYWNjb3VudCI6eyJyb2xlcyI6WyJtYW5hZ2UtYWNjb3VudCIsIm1hbmFnZS1hY2NvdW50LWxpbmtzIiwidmlldy1wcm9maWxlIl19fSwic2NvcGUiOiJhZG1pbiBwcm9maWxlIGVtYWlsIiwic2lkIjoiNjg5OTg0OWQtZDYwMS00N2M3LWIxN2MtNTEwMDNmM2FlNDE3IiwiZW1haWxfdmVyaWZpZWQiOnRydWUsInByZWZlcnJlZF91c2VybmFtZSI6ImJhZ3Vza3VybmlhMTAxMEBnbWFpbC5jb20iLCJlbWFpbCI6ImJhZ3Vza3VybmlhMTAxMEBnbWFpbC5jb20ifQ.PCsC7KC0cajM0oJGB1-l8UVJ-rigabkAgdiaW89095Bx9q9dBATeJLFIZX4vTHbXciTWw1Vy_S2Kzaeik5yiuPdbOuQrV2XgxWALa3wfp2k9qg1Hpt3vQhjJdo2lzDH3w9ubf39dV9llMzHwDs-hrOhePIimSrvy9Dpnut67X8T7AMJTpDipSaBCP5Vz2pIFdvcSACv7MUKD_vxWlCSLZRikAqdBaqb21uMsTkCOSMJhwlt0qXnkQjqEjQrlUSS__9ubHqtsnW1i35nMs0_bzGAixDiYDBka6gh92keKDAurd99FMIFhVxONFGls3OtTBoS4uAWwqlDc7Jc5YiqsfA'
          )
      ),
      params: new HttpParams()
        .set('userId', userId)
        .set('companyId', companyId),
    };

    return this.httpClient.get(
      `https://auth.alore.io:9090/invite/sendInvitationMail`,
      customHeader
    );
  }

  getTeammates(): Observable<any> {
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
          btoa(
            'eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICJJdEVxa1Z0VmpKdjJNeHZwNWloNS1BQ2FvR3luZ3A5SDNsaG9oUWxMaHBjIn0.eyJleHAiOjE2NTI2MDM1MDMsImlhdCI6MTY1MjE3MTUwMywianRpIjoiMTdiZGE1ZWEtN2ZiYS00NDhhLThkYjYtNDgxZWMyNDk2MmZjIiwiaXNzIjoiaHR0cHM6Ly9hdXRoLmFsb3JlLmlvOjg0NDMvYXV0aC9yZWFsbXMvbWFzdGVyIiwiYXVkIjoiYWNjb3VudCIsInN1YiI6ImYwNDJiYmUxLWM5MmItNDIxYi1hMjhhLWM2ZjViMjg3YmJkYyIsInR5cCI6IkJlYXJlciIsImF6cCI6IkJsYXplLWFsb3JlIiwic2Vzc2lvbl9zdGF0ZSI6IjY4OTk4NDlkLWQ2MDEtNDdjNy1iMTdjLTUxMDAzZjNhZTQxNyIsImFjciI6IjEiLCJhbGxvd2VkLW9yaWdpbnMiOlsiIiwiKiJdLCJyZWFsbV9hY2Nlc3MiOnsicm9sZXMiOlsiZGVmYXVsdC1yb2xlcy1tYXN0ZXIiLCJvZmZsaW5lX2FjY2VzcyIsInVtYV9hdXRob3JpemF0aW9uIl19LCJyZXNvdXJjZV9hY2Nlc3MiOnsiYWNjb3VudCI6eyJyb2xlcyI6WyJtYW5hZ2UtYWNjb3VudCIsIm1hbmFnZS1hY2NvdW50LWxpbmtzIiwidmlldy1wcm9maWxlIl19fSwic2NvcGUiOiJhZG1pbiBwcm9maWxlIGVtYWlsIiwic2lkIjoiNjg5OTg0OWQtZDYwMS00N2M3LWIxN2MtNTEwMDNmM2FlNDE3IiwiZW1haWxfdmVyaWZpZWQiOnRydWUsInByZWZlcnJlZF91c2VybmFtZSI6ImJhZ3Vza3VybmlhMTAxMEBnbWFpbC5jb20iLCJlbWFpbCI6ImJhZ3Vza3VybmlhMTAxMEBnbWFpbC5jb20ifQ.PCsC7KC0cajM0oJGB1-l8UVJ-rigabkAgdiaW89095Bx9q9dBATeJLFIZX4vTHbXciTWw1Vy_S2Kzaeik5yiuPdbOuQrV2XgxWALa3wfp2k9qg1Hpt3vQhjJdo2lzDH3w9ubf39dV9llMzHwDs-hrOhePIimSrvy9Dpnut67X8T7AMJTpDipSaBCP5Vz2pIFdvcSACv7MUKD_vxWlCSLZRikAqdBaqb21uMsTkCOSMJhwlt0qXnkQjqEjQrlUSS__9ubHqtsnW1i35nMs0_bzGAixDiYDBka6gh92keKDAurd99FMIFhVxONFGls3OtTBoS4uAWwqlDc7Jc5YiqsfA'
          )
      ),
    };

    return this.httpClient.get(
      'https://auth.alore.io:9090/user/getTeammates',
      customHeader
    );
  }

  gmailVerifyCode(code : string): Observable<any>{
    let params = new HttpParams()
      .set('code', code);

    return this.httpClient.post(
      'https://auth.alore.io:9090/social/getcode?' + params, {}
    );
  }

  outlookVerifyCode(code : string): Observable<any>{
    let params = new HttpParams()
      .set('code', code);

    return this.httpClient.post(
      'https://auth.alore.io:9090/outlook/getToken?' + params, {}
    );
  }

  getSignInLink(url: string){
    return this.httpClient.get(
      'https://auth.alore.io:9090/' + url
    );
  }
}
