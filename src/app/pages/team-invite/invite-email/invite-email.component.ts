import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatChipInputEvent } from '@angular/material/chips';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';

@Component({
  selector: 'app-invite-email',
  templateUrl: './invite-email.component.html',
  styleUrls: ['./invite-email.component.scss'],
})
export class InviteEmailComponent implements OnInit {
  separatorKeysCodes: number[] = [ENTER, COMMA];
  inputControl = new FormControl();
  // filteredUser: Observable<any[]>;
  users: any[] = ['Lemon'];
  // allUsers: any[] = [
  //   {
  //     label: 'Apple',
  //     id: 1,
  //   },
  //   {
  //     label: 'Lemon',
  //     id: 2,
  //   },
  //   {
  //     label: 'Lime',
  //     id: 3,
  //   },
  //   {
  //     label: 'Orange',
  //     id: 4,
  //   },
  //   {
  //     label: 'Strawberry',
  //     id: 5,
  //   },
  // ];

  @ViewChild('userInput') userInput!: ElementRef<HTMLInputElement>;

  constructor() {
    // this.filteredUser = this.inputControl.valueChanges.pipe(
    //   startWith(null),
    //   map((fruit: string | null) => (fruit ? this._filter(fruit) : this.allUsers.slice())),
    // );
  }

  ngOnInit(): void {}

  add(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();

    // Add our fruit
    if (value) {
      this.users.push(value);
    }

    // Clear the input value
    event.chipInput!.clear();

    this.inputControl.setValue(null);
  }

  remove(fruit: string): void {
    const index = this.users.indexOf(fruit);

    if (index >= 0) {
      this.users.splice(index, 1);
    }
  }

  // selected(event: MatAutocompleteSelectedEvent): void {
  //   this.users.push(event.option.viewValue);
  //   this.userInput.nativeElement.value = '';
  //   this.inputControl.setValue(null);
  // }

  // private _filter(value: any): any[] {
  //   console.log(value)
  //   const filterValue = value?.label?.toLowerCase() || value?.toLowerCase();

  //   return this.allUsers.filter(fruit => fruit.label.toLowerCase().includes(filterValue));
  // }
}
