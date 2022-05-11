import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
import { DEFAULT_PARAM } from 'src/assets/constants';

@Component({
  selector: 'app-team-invite',
  templateUrl: './team-invite.component.html',
  styleUrls: [
    './team-invite.component.scss',
    '../../../assets/style/main-layout.scss',
  ],
})
export class TeamInviteComponent implements OnInit {
  queryParams: string = '';

  constructor(
    private authService: AuthService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params: Params) => {
      this.queryParams = `https://${params['returnto']}`;
      if (!params['returnto']) {
        this.queryParams = DEFAULT_PARAM;
      }
    });
  }

  invite(): void {
    this.authService
      .sendInvitaionEmail('123', '123', 'asdasd')
      .subscribe((res) => {
        console.log(res);
      });
  }
}
