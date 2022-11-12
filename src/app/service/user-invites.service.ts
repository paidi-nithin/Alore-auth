import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IuserProfile } from 'src/app/model/user';

@Injectable({
  providedIn: 'root'
})

export class userInviteService {

  constructor(private httpClient: HttpClient) { }

  token = JSON.parse(localStorage.getItem('usrCompObj') || '{}').token;

  

  getAllTeammates(){

    const customHeader = {
        headers: new HttpHeaders().set(
          'Authorization',
          'Bearer ' + this.token
        ),
      };

    return this.httpClient.get('https://auth.alore.io:9090/user/getTeammates', customHeader);
  }
}
