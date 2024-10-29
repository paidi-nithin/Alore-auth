import { Component, OnInit } from '@angular/core';
import { UserInfoService } from 'src/app/service/userInfo.service';

@Component({
  selector: 'app-login-layout',
  templateUrl: './login-layout.component.html',
  styleUrls: ['./login-layout.component.scss']
})
export class LoginLayoutComponent implements OnInit {

  // Variables to store user information
  userName = "Anonymous User";
  userId = "anonymous";
  emailId = "";

  constructor(private userInfoService: UserInfoService) {}

  ngOnInit(): void {
   
  }

 

 
}
