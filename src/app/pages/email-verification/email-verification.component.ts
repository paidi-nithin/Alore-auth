import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';

@Component({
  selector: 'app-email-verification',
  templateUrl: './email-verification.component.html',
  styleUrls: ['./email-verification.component.scss']
})
export class EmailVerificationComponent implements OnInit {

  constructor(
    private authService : AuthService,
    private route : ActivatedRoute,
    private router : Router
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.queryParamMap.get('VerificationId')
    if (id) {
      this.verifyEmail(id)
    } else {
      alert('invalid verifiacation id')
      this.router.navigate(['../sign-up-confirmation'])
    }
  }

  verifyEmail(id : any){
    this.authService.verifyEmail(id).subscribe((resp) => {
      if (resp.responseCodeJson.code === 400) {
        alert(resp.responseCodeJson.message)
      }
      this.router.navigate([''])
    })
  }

}
