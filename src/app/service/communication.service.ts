import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { AuthService } from './auth.service';
import Shepherd from 'shepherd.js';
import { UserInfoService } from './userInfo.service';


@Injectable({
  providedIn: 'root'
})
export class CommunicationService {


  private calllDataFromSidebarsubject = new Subject<any>()
  calllDataFromSidebarObservable$ = this.calllDataFromSidebarsubject.asObservable()

  // for the sidebar-user-set-up

  private callDataFromOnboardSidebarsubject = new Subject<any>()
  calllDataFromUserSetUpSidebarObservable$ = this.callDataFromOnboardSidebarsubject.asObservable()

  // setting the user permsiion object

  private userPermissionSubject: BehaviorSubject<any> = new BehaviorSubject<any>(null);
  public userPermission$: Observable<any> = this.userPermissionSubject.asObservable();

  constructor(
    private authService: AuthService,
    private userinfoService:UserInfoService
  ) {
    this.loadUserPermission();
  }

  callingdataFromSidebar(status: any) {
    this.calllDataFromSidebarsubject.next(status)
  }

  // callingDataFromUserSetupSideBar(data:any){
  //   this.callDataFromOnboardSidebarsubject.next(data)
  // }

  callingDataFromUserSetupSideBar(data: any, source?: any) {
    const payload = { data, source };
    this.callDataFromOnboardSidebarsubject.next(payload);
  }


  private loadUserPermission(): void {
    // const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    // this.authService.getUserRole(token).subscribe((resp: any) => {
    //   if (resp.responseCodeJson.code == 200) {
    //     const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}')
    //     localStorage.setItem('usrCompObj', JSON.stringify({
    //       ...usrCompObj,
    //       role:resp.object
    //     }));
    //     this.userPermissionSubject.next(resp.object);
    //   }
    // });

    const userPermission = JSON.parse(localStorage.getItem('usrCompObj') || '{}').role;
    this.userPermissionSubject.next(userPermission);
  }


  public getUserPermission(): any {
    return this.userPermissionSubject.getValue();
  }

  // guide tips data

  public STEPS_BUTTONS = {
    back: {
      classes: "back-button",
      secondary: true,
      text: "<< Prev",
      type: "back"
    },
    cancel: {
      classes: "cancel-button",
      text: "Skip",
      // type:'cancel',
      action: () => {
       this.UpdateOnboardStatus()
      }

    },
    next: {
      classes: "next-button",
      text: "Next >>",
      type: "next"
    },
    close: {
      classes: "next-button",
      text: "Close",

    },
    done: {
      classes: "next-button",
      text: "Done",
      action: () => {
        this.UpdateOnboardStatus()
       }


    }
  };

  public defaultStepOptions = {
    classes: "shepherd-theme-arrows custom-default-class",
    scrollTo: true,
    cancelIcon: {
      enabled: false
    }
  };

  public steps: any = [
    {
      attachTo: {
        on: "left"
      },
      buttons: [this.STEPS_BUTTONS.next, this.STEPS_BUTTONS.cancel],
      classes: "",
      id: "add-new-team-mate-trigger",
      title: "Add a New Teammate",
      text: 'Click here to invite a new teammate to your team. You can assign roles and set permissions during the invite process.',
      cancelIcon: {
        enabled: true
      }
    }
,    
    {
      attachTo: {
        on: "right"
      },
      buttons: [this.STEPS_BUTTONS.back, this.STEPS_BUTTONS.cancel,this.STEPS_BUTTONS.next],
      classes: "custom-class_shepherd-left custom-class-name-2",
      id: "User Management",
      title: "Manage Your Users",
      text: 'Easily manage your team members and assign roles.',
      cancelIcon: {
        enabled: true
      }
    },
    {
      attachTo: {
        on: "right"
      },
      buttons: [this.STEPS_BUTTONS.back, this.STEPS_BUTTONS.cancel,this.STEPS_BUTTONS.next],
      classes: "custom-class_shepherd-left custom-class-name-2",
      id: "Invites",
      title: "Invite Team Members",
      text: 'Invite others to collaborate on your campaigns.',
      cancelIcon: {
        enabled: true
      }
    },
    {
      attachTo: {
        on: "right"
      },
      buttons: [this.STEPS_BUTTONS.back, this.STEPS_BUTTONS.cancel,this.STEPS_BUTTONS.next],
      classes: "custom-class_shepherd-left custom-class-name-2",
      id: "Billing",
      title: "Manage Billing Information",
      text: 'Review and update your billing details, check your subscription details, and view your payment history to ensure uninterrupted service.',
      cancelIcon: {
        enabled: true
      }
    },
    {
      attachTo: {
        on: "right"
      },
      buttons: [this.STEPS_BUTTONS.back, this.STEPS_BUTTONS.cancel,this.STEPS_BUTTONS.next],
      classes: "custom-class_shepherd-left custom-class-name-2",
      id: "Plans",
      title: "Choose a Plan",
      text: 'Select the best plan to suit your marketing needs.',
      cancelIcon: {
        enabled: true
      }
    },
    {
      attachTo: {
        on: "right"
      },
      buttons: [this.STEPS_BUTTONS.back, this.STEPS_BUTTONS.cancel,this.STEPS_BUTTONS.next],
      classes: "custom-class_shepherd-left custom-class-name-2",
      id: "Product Update",
      title: "Explore Product Updates",
      text: 'Stay updated with the latest features and improvements.',
      cancelIcon: {
        enabled: true
      }
    },
    {
      attachTo: {
        on: "right"
      },
      buttons: [this.STEPS_BUTTONS.back, this.STEPS_BUTTONS.cancel,this.STEPS_BUTTONS.next],
      classes: "custom-class_shepherd-left custom-class-name-2",
      id: "Alerts",
      title: "Manage Alerts",
      text: 'Customize your notification settings.',
      cancelIcon: {
        enabled: true
      }
    },
    {
      attachTo: {
        on: "right"
      },
      buttons: [this.STEPS_BUTTONS.back, this.STEPS_BUTTONS.cancel,this.STEPS_BUTTONS.next],
      classes: "custom-class_shepherd-left custom-class-name-2",
      id: "Domains in use",
      title: "Manage Domains",
      text: 'View and manage your active domains.',
      cancelIcon: {
        enabled: true
      }
    },
    {
      attachTo: {
        on: "right"
      },
      buttons: [this.STEPS_BUTTONS.back, this.STEPS_BUTTONS.done],
      classes: "custom-class_shepherd-left custom-class-name-2",
      id: "Stats",
      title: "View Campaign Statistics",
      text: 'Analyze the performance of your campaigns.',
      cancelIcon: {
        enabled: true
      }
    },
    
    
  ];



 UpdateOnboardStatus(){
  this.userinfoService.UpdateOnboardStatus().subscribe((res:any) =>{
    if(res.code ==200){
      const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}')
      localStorage.setItem('usrCompObj', JSON.stringify({
        ...usrCompObj, 
        onBoarding:1
      }));
      Shepherd.activeTour?.complete();


    }


  })

 }
  









}
