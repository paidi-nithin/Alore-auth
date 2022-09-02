import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationEnum } from 'src/app/interface/enum/notification-enum';
import { AuthService } from 'src/app/service/auth.service';
import { NotificationService } from 'src/app/service/notification.service';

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
    private notificationService : NotificationService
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
      this.notificationService.addNotification(
        resp.responseCodeJson.message,
        'info',
        NotificationEnum.INFO
      );
      this.router.navigate([''])
    })
  }

}
