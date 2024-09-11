import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { NotificationEnum } from 'src/app/model/notification-enum';
import { CommunicationService } from 'src/app/service/communication.service';
import { NotificationService } from 'src/app/service/notification.service';
import { UserControllerService } from 'src/app/service/user-controller.service';

@Component({
  selector: 'app-user-dashboard-form',
  templateUrl: './user-dashboard-form.component.html',
  styleUrls: ['./user-dashboard-form.component.scss']
})
export class UserDashboardFormComponent implements OnInit {

  userForm!: FormGroup;
  role:any;
  userPermission: any=0;
  userId: any;
  

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<UserDashboardFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any, 
   private Usercontrollerservice:UserControllerService,
   private notificationService: NotificationService,
   private communicationservice :CommunicationService
  ) { }

  ngOnInit(): void {
    this.communicationservice.callingdataFromSidebar('User Management')
    this.userPermission = JSON.parse(localStorage.getItem('usrCompObj') || '{}').role
    this.userId = JSON.parse(localStorage.getItem('usrCompObj') || '').userid || ''
    this.role = this.data.role
    this.userForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      Role: ['']
    });

    let intilarole = '';
    switch (this.data.role) {
      case 1:
        intilarole = 'Super Admin';
        break;
      case 2:
        intilarole = 'Admin';
        break;
      case 4:
        intilarole ='Editor'
        break;
      case 5:
        intilarole ='Viewer'
        break;
      default:
        break;
    }

    this.userForm.get('firstName')?.setValue(this.data.firstName);
    this.userForm.get('lastName')?.setValue(this.data.lastName);
    this.userForm.get('Role')?.setValue(intilarole);
  }

  changeUserRole(role: number) {
    this.role = role
    let desRole = '';
    switch (role) {
      case 1:
        desRole = 'Super Admin';
        break;
      case 2:
        desRole = 'Admin';
        break;
      case 4:
        desRole = 'Editor';
        break;
      case 5:
        desRole = 'Viewer';
        break;
      default:
        break;
    }

    this.userForm.get('Role')?.setValue(desRole);
  }

  UpdateTheDetails(){
   
    const payload = {
      "userId": this.data.userId,
      "firstName": this.userForm.get('firstName')?.value,
      "lastName": this.userForm.get('lastName')?.value,
      "role": this.role
    }
    
    this.Usercontrollerservice.updateDetials(payload).subscribe((resp:any) =>{
      if(resp.code == 200){
        this.dialogRef.close(true);
        this.notificationService.addNotification(
          'Success',
          'Profile is updated',
          NotificationEnum.SUCCESS
        )

      }

    })
    
  }

  getdisableStatus(userPermission: any) {
    if (userPermission == 1 || userPermission == 2) {
      return false

    }
    return true

  }

}
