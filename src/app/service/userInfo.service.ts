import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})

export class UserInfoService {
    
    token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    customHeader = {
        headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        this.token,
    )};

    constructor(private httpClient: HttpClient) { }
    
  
    uploadImage(file: FormData) {
        const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
        const customHeader = {
            headers: new HttpHeaders().set(
                'Authorization',
                'Bearer ' + token
            ),
        };
        
        const payload = {
            file : file
        }
        return this.httpClient.post(`${environment.backendAPiURl}/userSettings/uploadImage`,file,customHeader)
    }

    getUserProfile() {
        const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
        const customHeader = {
            headers: new HttpHeaders().set(
                'Authorization',
                'Bearer ' + token
            ),
        };

        return this.httpClient.get(`${environment.backendAPiURl}/userSettings/getUserProfile`, customHeader);

    }

    updateUserProfile(payload : any){
        const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
        const customHeader = {
            headers: new HttpHeaders().set(
                'Authorization',
                'Bearer ' + token
            ),
        };

        return this.httpClient.post(`${environment.backendAPiURl}/userSettings/updateProfile`,payload,customHeader)

    }

    updateStatus(userId:any,status:any){
        const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
        const customHeader = {
            headers: new HttpHeaders().set(
                'Authorization',
                'Bearer ' + token
            ),
        };
        return this.httpClient.post(`${environment.backendAPiURl}/user/updateStatus?userId=${userId}&status=${status}`,'',customHeader)


    }


    UpdateOnboardStatus() {
        const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
        const customHeader = {
            headers: new HttpHeaders().set(
                'Authorization',
                'Bearer ' + token
            ),
        };
        return this.httpClient.post(
            `${environment.backendAPiURl}/onboarding/completed`,
            '', 
            customHeader
        );
    }
    
}