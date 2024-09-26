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
  tempUserMail = new BehaviorSubject<string>('');
  tempSignUpUser = new BehaviorSubject<any>({});
  signUpConfirmation = new BehaviorSubject<boolean>(false);

  options = {
    headers: new HttpHeaders().set(
      'Content-Type',
      'application/x-www-form-urlencoded'
    ),
  };
  url: string = 'https://auth.alore.io:8443/auth/realms/master/protocol/openid-connect';
  token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
  

  constructor(private httpClient: HttpClient) { }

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
        'Bearer ' + tokenHeader
      ),
    };

    return this.httpClient.get(
      `${environment.backendAPiURl}/user/validateUser`,
      customHeader
    );
  }

  validateUserByPlan(tokenHeader: string): Observable<any> {
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' + tokenHeader
      ),
    };
    return this.httpClient.get(
      `${environment.backendAPiURl}/user/validateUser`,
      customHeader
    );
  }

  getUserRole(token: string){

    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' + token
      ),
    };
    return this.httpClient.get(
      `${environment.backendAPiURl}/user/getUserRole`,
      customHeader
      
    );
   
  }




  userDetailCheck(tokenHeader: string) {
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' + tokenHeader
      ),
    };

    return this.httpClient.get(
      `${environment.backendAPiURl}/user/isDetailsPresent`,
      customHeader
    );
  }

  checkDomain(tokenHeader: string): Observable<any> {
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' + tokenHeader
      ),
    };

    return this.httpClient.get(
      `${environment.backendAPiURl}/domain/checkDomain`,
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
        'Bearer ' + tokenHeader
      ),
    };

    return this.httpClient.get(
      `${environment.backendAPiURl}/user/emailValidation`,
      customHeader,
    );
  }

  verifyEmail(id: any): Observable<any> {
    return this.httpClient.get(
      `${environment.backendAPiURl}/user/emailVerify?VerificationId=` + id
    );
  }

  forgotPassword(email: any): Observable<any> {
    return this.httpClient.get(
      `${environment.backendAPiURl}/user/forgetPassword?email=` + email
    );
  }

  submitForgotPassword(id: string, password: string): Observable<any> {
    const payload = {
      id: id,
      password: password,
    };
    return this.httpClient.post(
      `${environment.backendAPiURl}/user/forgetPasswordChange`,
      payload
    );
  }

  sendInvitaionEmail(
    payload: any
  ): Observable<any> {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      )
    };

    return this.httpClient.post(
      `${environment.backendAPiURl}/invite/sendInvitationMail`,
      payload,
      customHeader
    );
  }

  getTeammates(): Observable<any> {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.get(
      `${environment.backendAPiURl}/user/getTeammates`,
      customHeader
    );
  }

  gmailVerifyCode(code: string): Observable<any> {
    let params = new HttpParams()
      .set('code', code);

    return this.httpClient.post(
      `${environment.backendAPiURl}/social/getcode?` + params, {}
    );
  }

  outlookVerifyCode(code: string): Observable<any> {
    let params = new HttpParams()
      .set('code', code);

    return this.httpClient.post(
      `${environment.backendAPiURl}/outlook/getToken?` + params, {}
    );
  }

  getSignInLink(url: string) {
    return this.httpClient.get(
      `${environment.backendAPiURl}/` + url
    );
  }

  getApprovalList(token: string) {
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.get(
      `${environment.backendAPiURl}/approval/getApprovalList`,
      customHeader
    );
  }


  approveUserInvitation(payload: any, token: string) {
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.post(
      `${environment.backendAPiURl}/approval/approveList`,
      payload,
      customHeader
    );
  }

  rejectUserInvitation(payload: any, token: string) {
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.post(
      `${environment.backendAPiURl}/approval/rejectUsers`,
      payload,
      customHeader
    );
  }

  requestApproval(companyId: string, token: string) {
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.get(
      `${environment.backendAPiURl}/approval/sendApproval?companyId=` + companyId,
      customHeader
    );
  }

  addNewTeam(token: string) {
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.get(
      `${environment.backendAPiURl}/company/addNewTeam`,
      customHeader
    );
  }

  getTeamList(token: string) {
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.get(
      `${environment.backendAPiURl}/user/getTeammates`,
      customHeader
    );
  }

  getAllTeam(token: string){
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.get(
      `${environment.backendAPiURl}/company/getAllTeam`,
      customHeader
    );
  }


  sendInvitation(token: string,payload: any) {

    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.post(
      `${environment.backendAPiURl}/invite/sendInvitationMail`, payload,
      customHeader
    );
  }

  getAllInvite(token: string) {

    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.get(
      `${environment.backendAPiURl}/invite/getAllInvitee`,
      customHeader
    );
  }


  updateRole(role: any, userId: any) {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;


    let params = new HttpParams()
      .set('roleType', role)
      .set('invitedTo', userId);

    const headers = new HttpHeaders()
      .set('Authorization', `Bearer ${token}`);

    return this.httpClient.post(
      `${environment.backendAPiURl}/role/updateRole`,
      params,
      { headers: headers }
    );
  }


  checkEmailValidity(email: string) {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.get(
      `${environment.backendAPiURl}/user/checkMail?email=` + email,
      customHeader
    );
  }

  getUserDetail(token: string) {
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.get(
      `${environment.backendAPiURl}/userSettings/getUserProfile`,
      customHeader
    );
  }

  acceptInvitation(invitationId: string) {
    return this.httpClient.get(
      `${environment.backendAPiURl}/invite/acceptedInvite?inviteId=` + invitationId,
    );
  }

  verifyUserEmail(token: string, email: string) {
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.get(
      'https://auth.alore.io:8443/auth/admin/realms/master/users?email=' + email,
      customHeader
    );
  }

  removeTeammates(payload: any){
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.post(`${environment.backendAPiURl}/invite/removeUser`, payload,
      customHeader
    );
   
  }

  saveActivity(type:any,token:any) {
    // let token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token,
      )
    };

    return this.httpClient.post(`${environment.backendAPiURl}/activity/save?type=${type}`, {}, customHeader)
  }

  resetPassword(password:any){
    let token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token,
      )
    };
    return this.httpClient.post(`${environment.backendAPiURl}/user/resetPassword?password=${password}`,{},customHeader)

  }
}
