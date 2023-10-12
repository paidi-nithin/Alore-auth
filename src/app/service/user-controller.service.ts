import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserControllerService {

  constructor(
    private httpClient: HttpClient
  ) { }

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
      'https://auth.alore.io:9090/user/getAllCompany',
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
      'https://auth.alore.io:9090/approval/getApprovalList',
      httpOptions
    );
  }

  updateUserRole(payload : any) {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.post(
      'https://auth.alore.io:9090/role/updateRole',
      payload,
      httpOptions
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
      
      'https://auth.alore.io:9090/invite/getAllInvitee',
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
      
      `https://auth.alore.io:9090/approval/removeUser?userId=${userId}`, {},
      httpOptions
    );

  }
}
