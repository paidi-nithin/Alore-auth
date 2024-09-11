import { HttpClient,  HttpParams, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IuserProfile } from 'src/app/model/user';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})

export class userInviteService {

  constructor(private httpClient: HttpClient) { }

  token = JSON.parse(localStorage.getItem('usrCompObj') || '{}').token;


  customHeader = {
    headers: new HttpHeaders().set(
      'Authorization',
      'Bearer ' + this.token
    ),
  };
  

  getAllTeammates(){
    return this.httpClient.get(`${environment.backendAPiURl}/domain/checkDomain`, this.customHeader);
  }

  sendInvitation(payload: any){
    return this.httpClient.post(`${environment.backendAPiURl}/invite/sendInvitationMail`, 
    payload,
    this.customHeader);
  }

  
  getUserList() {
    return this.httpClient.get(
      `${environment.coreBackendUrl}/user/getAllUsers`,
      {}
    );
  }

  getSharedUserList(campaignId : string) {
    let params = new HttpParams()
      .set('campaignId', campaignId);
    
    return this.httpClient.get(
      `${environment.coreBackendUrl}/permission/getUserList?${params}`,
      {}
    );
  }

  shareCampaign(payload : any[], campaignId: string) {
    let params = new HttpParams()
      .set('campaignId', campaignId);

    return this.httpClient.post(
      `${environment.coreBackendUrl}/share/shareCampaignList?${params}`,
      payload
    );
  }

  updateUserPermission(payload : any[]) {
    return this.httpClient.post(
      `${environment.coreBackendUrl}/permission/updateList`,
      payload
    );
  }

  removeUser(payload: any[], campaignId: string){
    return this.httpClient.post(
      `${environment.coreBackendUrl}/share/unShareList?campaignId=`+campaignId,
      payload
    );
  }



}
