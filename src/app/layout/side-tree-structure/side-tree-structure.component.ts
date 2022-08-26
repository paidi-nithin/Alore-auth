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
     name: 'Drip Campaigner'
    },
    {
     name: 'Inbox by Alore'
    },
    {
     name: 'Calendar'
    },
    {
     name: 'Blaze by Alore'
    },
    {
     name: 'Docs by Alore'
    },
    {
     name: 'Tables by Alore'
    },
   ]

  display: boolean = false;

  constructor(
    public layoutService: LayoutService,
  ) { }

  ngOnInit(): void {
  }

  get getNavStatus() {
    let bool: Boolean = this.layoutService.sidebar.value;
    this.display = true;
    return bool;
  }

  onClick() {
    // this.leftSide = true
    console.log("side-tree/ triggered")
  }

}
