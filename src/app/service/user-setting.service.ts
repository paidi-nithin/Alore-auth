import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IuserProfile } from 'src/app/model/user';

@Injectable({
  providedIn: 'root'
})

export class UserSettingService {

  constructor(private httpClient: HttpClient) { }



  getUpdateProfile(data : IuserProfile) {

    const payload = {
      firstName: data.firstName,
      lastName: data.lastName,
      jobTitle: data.jobTitle,
     }

    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      )
    };

   return this.httpClient.post('https://auth.alore.io:9090/userSettings/updateProfile',
   payload,
   customHeader
   )

  }

  uploadImage(image: any) {

    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      )
    };

    return this.httpClient.post('https://auth.alore.io:9090/userSettings/uploadImage',
   {
    file: image
   },
   customHeader
   )
  }
}
