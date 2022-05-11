import { M } from '@angular/cdk/keycodes';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
import { CommonService } from 'src/app/service/common.service';

@Component({
  selector: 'app-email-verification',
  templateUrl: './email-verification.component.html',
  styleUrls: ['./email-verification.component.scss']
})
export class EmailVerificationComponent implements OnInit {

  constructor(
    private authService : AuthService,
    private route : ActivatedRoute,
    private router : Router,
    private commonService : CommonService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.queryParamMap.get('VerificationId')
    if (id) {
      this.verifyEmail(id)
    } else {
      alert('invalid verifiacation id')
      this.router.navigate([''])
    }
  }

  verifyEmail(id : any){
    this.authService.verifyEmail(id).subscribe((resp) => {
      this.commonService.openAlert(
        'Info',
        resp.responseCodeJson.message,
        'purple',
        'info'
      )
      this.router.navigate([''])
    })
  }

}
