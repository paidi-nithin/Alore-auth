import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/service/auth.service';

@Component({
  selector: 'app-team-invite',
  templateUrl: './team-invite.component.html',
  styleUrls: [
    './team-invite.component.scss',
    '../../../assets/style/main-layout.scss',
  ],
})
export class TeamInviteComponent implements OnInit {
  constructor(private authService: AuthService) {}

  ngOnInit(): void {}

  invite(): void {
    this.authService
      .sendInvitaionEmail('123', '123', 'asdasd')
      .subscribe((res) => {
        console.log(res);
      });
  }
}
