import { Component, Input, OnInit } from '@angular/core';
import { IHomeSideBar } from 'src/app/dashboard';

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

  constructor() { }

  ngOnInit(): void {
  }




}
