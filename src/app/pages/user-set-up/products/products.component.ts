import { Component, OnInit } from '@angular/core';
import { LoginWorkflowService } from 'src/app/service/login-workflow.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {

  productsList:any=[
    {
      title:'Drip Campaigner',
      description:'Send emails that generate new business oppurtunities for you.',
      imageurl:'../../../../assets/img/alore-logo-img.svg',
      loade:false
    },
    {
      title:'Blaze Warmer',
      description:'Generate real engagement to Warm Up Your Email Address without any human intervention.',
      imageurl:'../../../../assets/img/blaze-logo.svg',
      loader:false
    }
  ]

  constructor(
    public loginWorkflow: LoginWorkflowService,
  ) { }

  ngOnInit(): void {
  }

  redirectToUrl(item:any) {
    const url = item.title
    for (let each of this.productsList){
      if(each.title == item.title){
        each.loader = true
      } else{
        each.loader = false
      }
    }
    const token =  JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    if(url.includes('Campaigner')){
      this.loginWorkflow.validateUser(token,'campaign.alore.io');

    }else if(url.includes('Warmer')){
      this.loginWorkflow.validateUser(token,'blaze.alore.io');

    } else{
      window.location.href = url;
    }
    setTimeout(() => {
      for (let each of this.productsList) {
        each.loader = false;
      }
    }, 5000);
  }

}
