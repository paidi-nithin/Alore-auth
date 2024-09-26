import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { Route, Router } from '@angular/router';
import { ShepherdService } from 'angular-shepherd';
import { Subscription } from 'rxjs';
import { IHomeSideBar } from 'src/app/dashboard';
import { AuthService } from 'src/app/service/auth.service';
import { CommunicationService } from 'src/app/service/communication.service';
import { LayoutService } from 'src/app/service/layout.service';

@Component({
  selector: 'app-side-tree-structure',
  templateUrl: './side-tree-structure.component.html',
  styleUrls: ['./side-tree-structure.component.scss']
})
export class SideTreeStructureComponent implements OnInit, OnDestroy,AfterViewInit {



  width = 250;
  userPermission: any;
  // leftTreeCollapse: boolean = true;
  windowURl: any = window.location.href
  callingDataFromsidebarSubscription: Subscription | any

  treeData: IHomeSideBar[] = [
    {
      name: 'User Management',
      link: '',
      selected: true,

    },
    {
      name: 'Invites',
      link: '',
      selected: false
    },
    {
      name: 'User Approvals',
      link: '',
      selected: false
    },
    {
      name: 'Billing',
      link: '',
      selected: false


    },
    {
      name: 'Plans',
      link: '',
      selected: false


    },
    {
      name: 'Product Update',
      link: '',
      selected: false
    },
    {
      name: 'Alerts',
      link: '',
      selected: false
    },
    {
      name: 'Domains in use',
      link: '',
      selected: false
    },
    {
      name: 'Stats',
      link: '',
      selected: false
    }

  ]


  display: boolean = false;

  constructor(
    public layoutService: LayoutService,
    private router: Router,
    private authService: AuthService,
    private commmunicationService: CommunicationService,
    private readonly _shepherdService: ShepherdService,
  ) {

  }
 


  ngOnInit(): void {
    this.callingDataFromsidebarSubscription = this.commmunicationService.calllDataFromSidebarObservable$.subscribe((res: any) => {
      if (res) {
        this.setTheSelectedItem(res)
      }
    })
    const treeDataString = localStorage.getItem('treeData');
    if (treeDataString) {
      const treeData = JSON.parse(treeDataString);
      this.treeData = treeData
    }
    this.getuserRole();
    this.setTheactiveWithWindowUrl()
  }

  ngOnDestroy(): void {
    this.callingDataFromsidebarSubscription?.unsubscribe()
  }

  ngAfterViewInit(): void {
    
    
  }

  getuserRole() {
    // let token = JSON.parse(localStorage.getItem('usrCompObj') || '').token || ''
    // this.authService.getUserRole(token).subscribe((resp: any) => {
    //   if(resp.responseCodeJson.code == 200){

    //     this.userPermission = resp.object;
    //     const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}')
    //     localStorage.setItem('usrCompObj', JSON.stringify({
    //               ...usrCompObj,
    //               role:this.userPermission
    //             }));



    //   }
    // })
    this.userPermission = JSON.parse(localStorage.getItem('usrCompObj') || '{}').role;

    if (this.userPermission != 1) {
      this.treeData = this.treeData.filter(item => item.name !== 'Billing');
      localStorage.setItem('treeData', JSON.stringify(this.treeData));
    }

    const onboardingStatus = JSON.parse(localStorage.getItem('usrCompObj') || '{}').onBoarding;
        if(onboardingStatus != 1){
          setTimeout(() => {
            this.extractsteps();
          }, 200);
         
        }

  }

  setTheactiveWithWindowUrl() {
    const windowURl = window.location.href.split('/')
    if (windowURl.length == 4) {
      this.maintainActiveStatus(this.treeData[0])

    } else {
      switch (windowURl[windowURl.length - 1]) {
        case 'invites':
          this.maintainActiveStatus({ name: 'Invites' })
          break;
        case 'plans':
          this.maintainActiveStatus({ name: 'Plans' });
          break;
        case 'product-updates':
          this.maintainActiveStatus({ name: 'Product Update' });
          break;
        case 'alerts':
          this.maintainActiveStatus({ name: 'Alerts' });
          break;
        case 'domains-in-use':
          this.maintainActiveStatus({ name: 'Domains in use' });
          break;
        case 'billing':
          this.maintainActiveStatus({ name: 'billing-page' });
          break;
        case 'stats':
          this.maintainActiveStatus({ name: 'Stats' });
          break;



      }
    }
  }





  setTheSelectedItem(pagetab?: any) {
    let destination = pagetab
    if (!pagetab) {
      destination = 'User Management'
    } else if (destination == 'Admin Portal') {
      destination = 'User Management'
    } else {
      destination = pagetab
    }

    for (let treeItem of this.treeData) {
      if (treeItem.name == destination) {
        treeItem.selected = true
      } else {
        treeItem.selected = false
      }
    }
    localStorage.setItem('treeData', JSON.stringify(this.treeData));



  }

  get getNavStatus() {
    let bool: Boolean = this.layoutService.sidebar.value;
    this.display = true;
    return bool;
  }

  toggleSidebar() {
    this.layoutService.updateSidebarStatus(true)
  }

  maintainActiveStatus(Item: any) {
    for (let treeItem of this.treeData) {
      if (treeItem.name == Item.name) {
        treeItem.selected = true
      } else {
        treeItem.selected = false
      }
    }
    localStorage.setItem('treeData', JSON.stringify(this.treeData));
  }

  GotoPage(Item: any) {
    for (let treeItem of this.treeData) {
      if (treeItem.name == Item.name) {
        treeItem.selected = true
      } else {
        treeItem.selected = false
      }
    }
    localStorage.setItem('treeData', JSON.stringify(this.treeData));

    switch (Item.name) {
      case 'User Management':
        this.router.navigateByUrl('/dashboard')
        break;
      case 'Billing':
        this.router.navigateByUrl('/dashboard/billing-page')
        break;
      case 'Product Update':
        this.router.navigateByUrl('/dashboard/product-updates')
        break;
      case 'Alerts':
        this.router.navigateByUrl('/dashboard/alerts')
        break;
      case 'Domains in use':
        this.router.navigateByUrl('/dashboard/domains-in-use')
        break;
      case 'Stats':
        this.router.navigateByUrl('/dashboard/stats')
        break;
      case 'Plans':
        this.router.navigateByUrl('/dashboard/plans')
        break;
      case 'Invites':
        this.router.navigateByUrl('/dashboard/invites')
        break;
      case 'User Approvals':
        this.router.navigateByUrl('/dashboard/user-approvals')
        break;

    }
  }


  extractsteps() {
    // Modify the steps to attach to the correct elements
    var guideSteps = this.commmunicationService.steps
    if(this.userPermission != 1){
       guideSteps  = this.commmunicationService.steps.filter((item:any) =>item.id !== 'Billing')
    }
    const modifiedSteps = guideSteps.map((step: any) => {
      const elementId = this.getElementIdForStep(step.id); // Custom method to determine the element ID
      const element = document.getElementById(elementId);
      
      if (element) {
        step.attachTo.element = element;
      }

      return step;
    });

    this._shepherdService.defaultStepOptions = this.commmunicationService.defaultStepOptions;
    this._shepherdService.modal = true;
    this._shepherdService.addSteps(modifiedSteps);
    this.startTour()

  }
  getElementIdForStep(stepId: string): string {
    // Map your step IDs to the corresponding element IDs

    return stepId
  }

  startTour() {
    this._shepherdService.start();

  }
}
