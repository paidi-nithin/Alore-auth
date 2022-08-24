import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserControllerService {

  Token: any

  constructor(
    private httpClient: HttpClient
  ) { }


  companyData(Token: string) {
    // let params = new HttpParams()

    let httpOptions = {
      headers: new HttpHeaders({
        'Authorization': this.Token
      })
    }

    return this.httpClient.get(
      'https://auth.alore.io:9090/user/getAllCompany',
      httpOptions
    );



    // return this.httpClient.get(
    //   `${environment.coreBackendUrl}/user/getAllCompany`
    // );
  }
}
