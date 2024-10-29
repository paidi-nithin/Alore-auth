import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IuserProfile } from 'src/app/model/user';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})

export class UserSettingService {

  constructor(private httpClient: HttpClient) { }



  getUpdateProfile(token: string,data : IuserProfile) {

    const payload = {
      firstName: data.firstName,
      lastName: data.lastName,
      jobTitle: data.jobTitle,
      source:   data.referralSource,
      companyName:data.companyName ,
     }

    // const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      )
    };

   return this.httpClient.post(`${environment.backendAPiURl}/userSettings/updateProfile`,
   payload,
   customHeader
   )
  }

  uploadImage(image: FormData) {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      )
    };
    return this.httpClient.post(`${environment.backendAPiURl}/userSettings/uploadImage`,image,customHeader)
  }


  UpdateOnboardStep(step:any,isLastStep:any){
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      )
    };
    return this.httpClient.post(`${environment.backendAPiURl}/user/updateOnboardStep?step=${step}&isLast=${isLastStep}`,'',customHeader)
    

  }

  
}
