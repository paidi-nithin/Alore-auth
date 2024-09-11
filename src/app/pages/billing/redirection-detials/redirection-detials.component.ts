import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';

@Component({
  selector: 'app-redirection-detials',
  templateUrl: './redirection-detials.component.html',
  styleUrls: ['./redirection-detials.component.scss']
})
export class RedirectionDetialsComponent implements OnInit {
  currentURL: any;
  token:any;
  camploader:any = false;
  blazeloader:any = false;



  constructor(
    public dialogRef: MatDialogRef<RedirectionDetialsComponent>,
    private loginflowService:LoginWorkflowService,
    private route: ActivatedRoute,
    private router: Router,
    
  ) { }

  ngOnInit(): void {
    this.token =  JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    this.currentURL = window.location.href
    
  }


  redirectTocampaign(){
    this.camploader =true;
    this.loginflowService.validateUser(this.token,'campaign.alore.io');
    setTimeout(() => {
      this.camploader =false;
      this.dialogRef.close();
    }, 1500);
   
  }

  redirectToblaze(){
    this.blazeloader =true;
    this.loginflowService.validateUser(this.token,'blaze.alore.io');
    setTimeout(() => {
      this.blazeloader =false;
      this.dialogRef.close();
    }, 1500);
  }

  close(){
    this.dialogRef.close(this.currentURL)
    if(this.currentURL.includes('billing')){
      this.router.navigateByUrl('dashboard')

    }
    
  }

  

}
