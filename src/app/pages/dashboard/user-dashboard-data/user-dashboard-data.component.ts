import { Component, OnInit } from '@angular/core';
import { UserControllerService } from 'src/app/service/user-controller.service';

@Component({
  selector: 'app-user-dashboard-data',
  templateUrl: './user-dashboard-data.component.html',
  styleUrls: ['./user-dashboard-data.component.scss']
})
export class UserDashboardDataComponent implements OnInit {

  disabledButton: boolean = false;
  neutral: boolean = false;
  Token: any;

  constructor(
    private companyData: UserControllerService
  ) { }

  ngOnInit(): void {
    console.log(this.getData(this.Token))
    this.getData(this.Token)

    const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '{}')
    this.Token = usrCompObj?.token
  }



  getData(Token: any) {
    this.companyData.companyData(this.Token).subscribe((res: any) => {
      console.log(res)
    })
  }

}
