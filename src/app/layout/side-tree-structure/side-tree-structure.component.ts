import { Component, Input, OnInit } from '@angular/core';
import { IHomeSideBar } from 'src/app/dashboard';
import { LayoutService } from 'src/app/service/layout.service';

@Component({
  selector: 'app-side-tree-structure',
  templateUrl: './side-tree-structure.component.html',
  styleUrls: ['./side-tree-structure.component.scss']
})
export class SideTreeStructureComponent implements OnInit {

  @Input() leftTree: boolean = false;

  width = 291;
  leftTreeCollapse: boolean = true;

  treeData: IHomeSideBar[] = [
    {
     name: 'Drip Campaigner',
     link: 'http://campaign.alore.io/'
    },
    {
     name: 'Inbox by Alore',
     link: ''
    },
    {
     name: 'Calendar',
     link: ''
    },
    {
     name: 'Blaze by Alore',
     link: 'https://blaze.alore.io/'
    },
    {
     name: 'Docs by Alore',
     link: 'https://docs.alore.io/'
    },
    {
     name: 'Tables by Alore',
     link: 'https://alore.io/'
    },
   ]

  constructor(
    private layoutService: LayoutService
  ) { }

  ngOnInit(): void {
  }


  redirectToUrl(url : string) {
    window.location.href = url
  }
  
  toggleSidebar(){
    this.layoutService.updateSidebarStatus(true)
  }

}
