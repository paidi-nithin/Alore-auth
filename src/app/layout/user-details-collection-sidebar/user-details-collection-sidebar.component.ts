import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { UserTeamInfoService } from 'src/app/service/user-team-info.service';

@Component({
  selector: 'app-user-details-collection-sidebar',
  templateUrl: './user-details-collection-sidebar.component.html',
  styleUrls: ['./user-details-collection-sidebar.component.scss']
})
export class UserDetailsCollectionSidebarComponent implements OnInit,OnDestroy {
  loader: any = false;
  iterations: any;
  setupsidebarsubscription: Subscription | any
  stepsList: any = [
    {
      id: 1,
      name: 'Update Your Work Profile',
      completed: false,
      selected: true,
      routingpath: 'user-organization-info'
    },
    {
      id: 2,
      name: "Explore Alore's Features",
      completed: false,
      selected: false,
      routingpath: 'user-organization-info/explore'
    }
  ];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private teminfoservice:UserTeamInfoService
  ) { }

 

  ngOnInit(): void {

    this.setupsidebarsubscription = this.teminfoservice.UserDetailsCollectionSidebarObservable$.subscribe((res: any) => {
      if (res) {
        this.retriveInfo()
        
      }
    })
    this.retriveInfo()

   


  }
  ngOnDestroy(): void {
  this.setupsidebarsubscription?.unsubscribe()
  }

  

  goto(path: any ,id:any) {
    // Find the step ID based on routing path
    const step = this.stepsList.find((step:any) => step.id === id);
    if (step) {
      this.router.navigateByUrl(`/${path}`);
    }
  }

 

  retriveInfo(): void {
    this.loader = true;
    this.teminfoservice.retriveTeamInfo().subscribe((res: any) => {
      this.loader = false;
      if (res.responseCodeJson.code === 200) {
      this.stepsList[0].completed = true;
      this.stepsList[0].selected = false
      this.stepsList[1].selected = true
      this.router.navigateByUrl('/user-organization-info/explore')       
      } else{
        this.stepsList.forEach((each:any) =>{
          this.stepsList.completed =false
        })
        this.stepsList[0].selected = true;

      }
    });
  }
}
