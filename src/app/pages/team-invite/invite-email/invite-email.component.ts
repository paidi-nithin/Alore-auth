import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { Component, ElementRef, OnInit, Output, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatChipInputEvent } from '@angular/material/chips';
import { EventEmitter } from '@angular/core';
import { AuthService } from 'src/app/service/auth.service';

export interface IUserEmail {
  email: string,
  isExist: boolean,
  isLoading: boolean;
  isValid: boolean
}

@Component({
  selector: 'app-invite-email',
  templateUrl: './invite-email.component.html',
  styleUrls: ['./invite-email.component.scss'],
})
export class InviteEmailComponent implements OnInit {

  loader: boolean = false;
  separatorKeysCodes: number[] = [ENTER, COMMA];
  inputControl = new FormControl();
  users: IUserEmail[] = [];

  @ViewChild('userInput') userInput!: ElementRef<HTMLInputElement>;
  @Output() updateUserSelection : EventEmitter<any> = new EventEmitter();

  constructor(
    private authService : AuthService
  ) {
  }

  ngOnInit(): void {}

  add(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();
    if (value) {
      this.checkEmailValidity(value);
    }
    event.chipInput!.clear();
    this.inputControl.setValue(null);
  }

  checkEmailValidity(email : string) {
    const tempEmailData : IUserEmail = {
      email: email || '',
      isExist: false,
      isLoading: true,
      isValid: this.validateEmail(email)
    }
    this.users.push(tempEmailData)
    this.authService.checkEmailValidity(email).subscribe((resp : any) => {
      const selectedEmailData = this.users[
        this.users.indexOf(tempEmailData)
      ]
      selectedEmailData.isLoading = false
      selectedEmailData.isExist = resp?.object
      this.emitValue()
    })
  }

  remove(user: IUserEmail): void {
    const index = this.users.indexOf(user);
    if (index >= 0) {
      this.users.splice(index, 1);
      this.updateUserSelection.emit(this.users)
      this.emitValue()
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

  emitValue() {
    let validEmail: string[] = [] 
    this.users.forEach((obj : IUserEmail) => {
      if (!obj.isExist && obj.isValid) {
        validEmail.push(obj.email)
      }
    })
    
    this.updateUserSelection.emit(validEmail)
  }
}
