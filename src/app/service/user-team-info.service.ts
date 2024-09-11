import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs/internal/Subject';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserTeamInfoService {

   // for the UserDetailsCollectionSidebarComponent

   private UserDetailsCollectionSidebarsubject =new Subject<any>()
   UserDetailsCollectionSidebarObservable$ = this.UserDetailsCollectionSidebarsubject.asObservable()

   UserDetailsCollectionSidebar(data: any, source?: any) {
    const payload = { data, source };
    this.UserDetailsCollectionSidebarsubject.next(payload);
}

  constructor(
    private httpClient: HttpClient
  ) { }




  saveTeamInfo(payload: any){
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };
    return this.httpClient.post(`${environment.backendAPiURl}/teaminfo/save`, 
    payload,
    httpOptions);
  }

  retriveTeamInfo(){
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };
    return this.httpClient.get(`${environment.backendAPiURl}/teaminfo/retrieve`,httpOptions );
  }

  retriveTeaminfoWithToken(token:any){         /// used this function in login workflow service
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };
    return this.httpClient.get(`${environment.backendAPiURl}/teaminfo/retrieve`,httpOptions );

  }

}
