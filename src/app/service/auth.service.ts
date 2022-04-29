import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

interface ISignInterface {
  email : string
  password : string
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  options = {
    headers: new HttpHeaders()
      .set('Content-Type', 'application/x-www-form-urlencoded')
  };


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

    // const payload = {
    //   client_id: 'Blaze-alore',
    //   username: data.email,
    //   password: data.password,
    //   grant_type: 'grant_type',
    //   client_secret: 'gzxwZqD1cfq0eSWbWV5K6VvrRLJF6PUn'
    // }
    return this.httpClient.post(
      'https://auth.alore.io:8443/auth/realms/master/protocol/openid-connect/token', payload.toString(), this.options
    );
  }
}
