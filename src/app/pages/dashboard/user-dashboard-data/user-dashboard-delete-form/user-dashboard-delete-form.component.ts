import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Observable, map, startWith } from 'rxjs';
import { NotificationEnum } from 'src/app/model/notification-enum';
import { NotificationService } from 'src/app/service/notification.service';
import { UserControllerService } from 'src/app/service/user-controller.service';

@Component({
  selector: 'app-user-dashboard-delete-form',
  templateUrl: './user-dashboard-delete-form.component.html',
  styleUrls: ['./user-dashboard-delete-form.component.scss']
})
export class UserDashboardDeleteFormComponent implements OnInit {
  loader:any = false;
  deleteLoader:any = false;
  searchUser = new FormControl('');
  invitedList:any[] = []
  transferOption: string = 'transfer'; 
  mailSelectionVisibility: boolean = true;
  filteredUser!: Observable<any[]>;
  deletingUserID:any;
  transferingUserEmial:any;
  transferinguserId:any;

  constructor(
    public dialogRef: MatDialogRef<UserDashboardDeleteFormComponent>,
    private fb: FormBuilder,
    private Userinfoservice: UserControllerService,
    @Inject(MAT_DIALOG_DATA) public data: any, 
    private notificationService: NotificationService,
  ) { }

  ngOnInit(): void {
    
    this.deletingUserID = this.data.userId

    // call all the temamates to transfer the data
    this.getallTeamMates()

  }

  getallTeamMates(){
    this.Userinfoservice.getAllTeamMatesToTransfer().subscribe((res:any) =>{
      if(res.responseCodeJson.code == 200){
        this.invitedList = res.list;
        this.invitedList = this.invitedList.filter(user => user.userId !== this.deletingUserID);

  
        this.filteredUser = this.searchUser.valueChanges.pipe(
          startWith(''),
          map(state => 
            (state ? this.filterUser(state) : this.invitedList.slice())
          ),
        );


        
      }

    })
  }

  filterUser(value: string) {
    
    const filterValue = value.toLowerCase();
    return this.invitedList.filter((user:any) => {
      return (user.emailId != undefined &&  user.emailId.toLowerCase().includes(filterValue))
   
    }
    );
  }

  Transfer(){
    
    this.loader = true;
    // call campaign  transfer

    this.Userinfoservice.campaignTransfer(this.deletingUserID,this.transferinguserId).subscribe((res:any) =>{

      if(res.code == 200 || res.code == 409){
        const notificationcontent = res.code == 200 ? 'campaign Data Transfered' : res.message
        const notificationstatus = res.code == 200 ? 'success': 'warning'
        const notificationEnum = res.code == 200?  NotificationEnum.SUCCESS : NotificationEnum.WARNING
        
        this.notificationService.addNotification(
          notificationcontent,
          notificationstatus,
          notificationEnum
        )
        this.Userinfoservice.BlazeTransfer(this.deletingUserID,this.transferinguserId).subscribe((res:any) =>{
          if(res.code == 200 || res.code == 409){
            const notificationcontent = res.code == 200 ? 'Blaze Data Transfered' : res.message;
            const notificationstatus = res.code == 200 ? 'success': 'warning'
            const notificationEnum = res.code == 200?  NotificationEnum.SUCCESS : NotificationEnum.WARNING
            this.notificationService.addNotification(
              notificationcontent,
              notificationstatus,
              notificationEnum
            )
            this.deleteProfile()
          }
        })
      }

    })


    // call blaze transfer


  }


 

  deleteProfile(){
    this.deleteLoader = true
    this.Userinfoservice.deletingProfile(this.deletingUserID).subscribe((res:any) =>{
      if(res.code == 200){
       
        this.loader =false;
        this.deleteLoader= false
        this.notificationService.addNotification(
          'Profile is deleted',
          'Warning',
          NotificationEnum.DANGER
        )
        
        
      }

      else {
        this.loader =false;
        this.deleteLoader= false
        this.notificationService.addNotification(
          res.message,
          'Warning',
          NotificationEnum.DANGER
        )

      }
      this.dialogRef.close(true);
    })

  }
  selectTheTransferingUser(transferignDetails:any){
   
    this.searchUser.setValue(transferignDetails.emailId);
    this.transferingUserEmial = transferignDetails.emailId
    this.transferinguserId = transferignDetails.userId


  }

  handleTransferOption(option: string) {
    this.transferOption = option;
}

}
