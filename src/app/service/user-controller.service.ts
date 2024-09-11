import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserControllerService {

  private recallActivity = new Subject<void>();

  recallActivitymethod$ = this.recallActivity.asObservable();

  constructor(
    private httpClient: HttpClient
  ) { }

  activitycallMethod() {
    this.recallActivity.next();
  }

  getUserData() {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.get(
      `${environment.backendAPiURl}/user/getAllCompany`,
      httpOptions
    );
  }

  getApprovalList() {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.get(
      `${environment.backendAPiURl}/approval/getApprovalList`,
      httpOptions
    );
  }

  updateUserRole(payload: any) {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
  
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': 'Bearer ' + token
      })
    };
  
    const params = new HttpParams()
      .set('invitedTo', payload.userId)
      .set('roleType', payload.roleType);
  
    return this.httpClient.post(
      `${environment.backendAPiURl}/role/updateRole`,
      {},
      {
        headers: httpOptions.headers,
        params: params
      }
    );
  }

  getAllInvite() {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.get(
      
      `${environment.backendAPiURl}/invite/getAllInvitee`,
      httpOptions
    );
  }

  rejectUser(userId: string){
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.post(
      
      `${environment.backendAPiURl}/approval/removeUser?userId=${userId}`, {},
      httpOptions
    );

  }


  // getting all the teammates

  getAllTeamMatesToTransfer(){
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.get(
      
      `${environment.backendAPiURl}/company/getAllTeammates`,
      httpOptions
    );

  }


  // transfer to campaign


  campaignTransfer(DeleteId:any,TransferingId:any){
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.post(
      
      `https://campaign.alore.io:9092/campaign/transferCampaignPermission?deletedUserId=${DeleteId}&transferringUserId=${TransferingId}`, {},
      httpOptions
    );
  }

  BlazeTransfer(DeleteId:any,TransferingId:any){
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.post(
      
      `https://blaze.alore.io:9098/campaign/transferCampaignPermission?deletedUserId=${DeleteId}&transferringUserId=${TransferingId}`, {},
      httpOptions
    );
  }

  deletingProfile(deletingid:any){
    const token = JSON.parse(localStorage.getItem('usrCompObj')||'{}')?.token;
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.post(
      `${environment.backendAPiURl}/user/deleteAccount?userToDelete=${deletingid}`,{},httpOptions
    )
  }


  RemoveUserInvite(payload: any){
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.post(
      
      `${environment.backendAPiURl}/invite/removeUser`,payload,
      httpOptions
    );

  }

  getallTimeZones(){
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.get(
      `${environment.backendAPiURl}/timeZone/getAll`,
      httpOptions
    );

  }

  getUserActivity(){
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };
    return this.httpClient.get(`${environment.backendAPiURl}/activity/getByUserId`,httpOptions);
}

updateDetials(payload:any){
  const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
  const httpOptions = {
    headers: new HttpHeaders().set(
      'Authorization',
      'Bearer ' +
      token
    ),
  };

  return this.httpClient.post(
    
    `${environment.backendAPiURl}/user/updateProfile`,payload,
    httpOptions
  );

}










}
