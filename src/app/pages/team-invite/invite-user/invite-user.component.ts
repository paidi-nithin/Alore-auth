import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/service/auth.service';

@Component({
  selector: 'app-invite-user',
  templateUrl: './invite-user.component.html',
  styleUrls: ['./invite-user.component.scss'],
})
export class InviteUserComponent implements OnInit {
  allComplete: boolean = false;
  checkboxComplete: boolean = false;
  teammates: any[] = [];

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.getTeammates().subscribe((res: any) => {
      this.teammates = res.list;
    });
  }

  getInitial(name: string): string {
    const initial = name.split(' ');
    if (initial.length < 2) {
      return name.slice(0, 2);
    }

    let finalInitial = '';
    for (const name of initial) {
      name[0];
      finalInitial += name[0];
    }
    return finalInitial.slice(0, 2);
  }

  setAll(completed: boolean): void {
    this.allComplete = completed;
    this.checkboxComplete = completed;
  }

  setOne(): void {
    this.allComplete = false;
  }
}
