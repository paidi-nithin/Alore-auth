import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommunicationService } from 'src/app/service/communication.service';

@Component({
  selector: 'app-verify-documents',
  templateUrl: './verify-documents.component.html',
  styleUrls: ['./verify-documents.component.scss']
})
export class VerifyDocumentsComponent implements OnInit {

  // **************************************didn't used it any where just removed it as sir recommended **************************************
  userPermission: any;

  constructor(
    private communicationService: CommunicationService,
    private router: Router,
  ) { }

  ngOnInit(): void {
    this.userPermission = JSON.parse(localStorage.getItem('usrCompObj') || '{}').role;
    

  }

  next(){
    if(this.userPermission == 1){
      this.communicationService.callingDataFromUserSetupSideBar(6)  
    this.router.navigateByUrl('/user-setup/confirmation')

    } else{
      this.communicationService.callingDataFromUserSetupSideBar(5)  
    this.router.navigateByUrl('/user-setup/confirmation')
    }
    
    

  }

}
