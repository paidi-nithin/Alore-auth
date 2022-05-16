import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { Component, ElementRef, OnInit, Output, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatChipInputEvent } from '@angular/material/chips';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { EventEmitter } from '@angular/core';

@Component({
  selector: 'app-invite-email',
  templateUrl: './invite-email.component.html',
  styleUrls: ['./invite-email.component.scss'],
})
export class InviteEmailComponent implements OnInit {

  separatorKeysCodes: number[] = [ENTER, COMMA];
  inputControl = new FormControl();
  users: any[] = [];
  validEmail: string[] = []

  @ViewChild('userInput') userInput!: ElementRef<HTMLInputElement>;
  @Output() updateUserSelection : EventEmitter<any> = new EventEmitter();

  constructor() {
  }

  ngOnInit(): void {}

  add(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();
    if (this.validateEmail(value)) {
      this.validEmail.push(value)
    }
    this.updateUserSelection.emit(this.validEmail)
    // Add our fruit
    if (value) {
      this.users.push(value);
    }

    // Clear the input value
    event.chipInput!.clear();

    this.inputControl.setValue(null);
  }

  remove(user: string): void {
    const index = this.users.indexOf(user);
    if (index >= 0) {
      this.users.splice(index, 1);
    }

    const validEmailIndex = this.validEmail.indexOf(user);
    if (validEmailIndex >= 0) {
      this.validEmail.splice(index, 1);
      this.updateUserSelection.emit(this.validEmail)
    }
  }

  validateEmail(email : string) {
    const firstValidation = email.split('@')
    if (firstValidation.length >= 2) {
      const secondValidateion = firstValidation[1].split('.')
      if (secondValidateion.length >= 2) {
        return true
      } else {
         return false
      }
    } else {
      return false
    }
  }
}
