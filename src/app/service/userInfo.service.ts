import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';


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
        
        const payload = {
            file : file
        }
        return this.httpClient.post('https://auth.alore.io:9090/userSettings/uploadImage',file,this.customHeader)
    }

    getUserProfile(){
        return this.httpClient.get("https://auth.alore.io:9090/userSettings/getUserProfile",this.customHeader);
    }

    updateUserProfile(payload : any){

        return this.httpClient.post('https://auth.alore.io:9090/userSettings/updateProfile',payload,this.customHeader)

    }
}