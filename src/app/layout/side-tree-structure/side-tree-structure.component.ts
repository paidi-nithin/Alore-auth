import { Component, OnInit } from '@angular/core';
import { IHomeSideBar } from 'src/app/dashboard';
import { LayoutService } from 'src/app/service/layout.service';

@Component({
  selector: 'app-side-tree-structure',
  templateUrl: './side-tree-structure.component.html',
  styleUrls: ['./side-tree-structure.component.scss']
})
export class SideTreeStructureComponent implements OnInit {



  width = 291;
  // leftTreeCollapse: boolean = true;

  treeData: IHomeSideBar[] = [
    {
     name: 'Drip Campaigner',
     link: 'http://campaign.alore.io/'
    },
    // {
    //  name: 'Inbox by Alore',
    //  link: ''
    // },
    // {
    //  name: 'Calendar',
    //  link: ''
    // },
    {
     name: 'Blaze Alore',
     link: 'https://blaze.alore.io/'
    },
    // {
    //  name: 'Docs by Alore',
    //  link: 'https://docs.alore.io/'
    // },
    // {
    //  name: 'Tables by Alore',
    //  link: 'https://alore.io/'
    // },
   ]


  display: boolean = false;

  constructor(
    public layoutService: LayoutService,
  ){
    if (!localStorage.getItem('activeProduct')) {
      localStorage.setItem('activeProduct', 'Drip Campaigner')
    }
  }

  ngOnInit(): void {
  }

  get getNavStatus() {
    let bool: Boolean = this.layoutService.sidebar.value;
    this.display = true;
    return bool;
  }

  toggleSidebar(){
    this.layoutService.updateSidebarStatus(true)
  }

  changeSidebar(sidebarName : string) {
    localStorage.setItem('activeProduct', sidebarName)
  }

  get getLocalActiveProduct() {
    if (!localStorage.getItem('activeProduct')) {
      return 'Drip Campaigner'
    } else {
      return localStorage.getItem('activeProduct')
    }
  }

}
