import { AfterViewInit, Component, ElementRef, OnInit, Renderer2 } from '@angular/core';
import { UserInfoService } from './service/userInfo.service';

@Component({
  selector: 'app-root',
  template: '<router-outlet></router-outlet>'
})
export class AppComponent implements  OnInit {
  title = 'alore-authenticator';

  firstName: string = "Anonymous";
  lastName: string = "User";
  userId = "anonymous";
  emailId = "anonymous@example.com";

  constructor(
    private userInfoService: UserInfoService,
    private renderer: Renderer2,
    private el: ElementRef
  ) {}

  ngOnInit(): void {
    // this.getFreshchatUserDetails()
   
  }

 

  // getFreshchatUserDetails() {
  //   // Check if user info exists in localStorage
  //   const usrCompObj = localStorage.getItem('usrCompObj');
  //   const parsedUsrCompObj = usrCompObj ? JSON.parse(usrCompObj) : null;

  //   if (parsedUsrCompObj?.token) {
  //     //  // If user token and userid exist, fetch profile details
  //     //  this.userId = parsedUsrCompObj.userid;
  //     this.getUserProfile();  // Fetch full profile details
  //   } else {
  //     // Initialize Freshchat for anonymous users
  //     // this.initFreshChat();
  //   }
  // }




  // widget function
  // initFreshChat() {
  //   console.log('initFreshChat', this.userId, this.firstName, this.lastName, this.emailId);

  //   (window as any).fwcrm.on("user:created", () => {
  //     (window as any).fcWidget.setExternalId(this.userId);
  //     (window as any).fcWidget.user.setFirstName(this.firstName || "Anonymous");
  //     (window as any).fcWidget.user.setLastName(this.lastName || "User");
  //     (window as any).fcWidget.user.setEmail(this.emailId);
  //     (window as any).fcWidget.user.setProperties({
  //       plan: "Pro",                
  //       status: "Active"                
  //     });
  //   });
  // }

  // Method to fetch user profile from the API
  // getUserProfile() {
  //   this.userInfoService.getUserProfile().subscribe((resp: any) => {
  //     if (resp.responseCodeJson.code == 200) {
  //       const { firstName, lastName, userId, emailId } = resp.object;
  //       this.firstName = firstName;
  //       this.lastName = lastName;
  //       this.userId = userId;
  //       this.emailId = emailId || this.emailId;
  //       // this.initFreshChat();
  //     }
  //   });
  // }
  

  

 

 
}
