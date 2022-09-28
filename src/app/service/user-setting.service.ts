import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IuserProfile } from 'src/app/model/user';



@Injectable({
  providedIn: 'root'
})
export class UserSettingService {

  constructor(private httpClient: HttpClient) { }


  getUpdateProfile(params: IuserProfile) {

   return this.httpClient.post('https://auth.alore.io:9090/userSettings/updateProfile', {
    "firstName": params.firstName,
    "lastName": params.lastName
   })

   


  }
}
