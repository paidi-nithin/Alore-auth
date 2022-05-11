import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/service/auth.service';
import { Teammate } from 'src/assets/interfaces';

@Component({
  selector: 'app-invite-user',
  templateUrl: './invite-user.component.html',
  styleUrls: ['./invite-user.component.scss'],
})
export class InviteUserComponent implements OnInit {
  allComplete: boolean = false;
  checkboxComplete: boolean = false;
  teammates: Teammate[] = [];

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.getTeammates().subscribe((res: any) => {
      this.teammates = res.list.map((item: Teammate) => {
        const newObj = {
          ...item,
          included: item.registered,
        };
        return newObj;
      });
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
    this.teammates.forEach(
      (t) => (t.included = t.registered ? true : completed)
    );
  }

  updateAllComplete(): void {
    this.allComplete =
      this.teammates !== null && this.teammates.every((t) => t.included);
  }
}
