import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-personal-field',
  templateUrl: './personal-field.component.html',
  styleUrls: ['./personal-field.component.scss']
})
export class PersonalFieldComponent implements OnInit {

  firstName = new FormControl();
  lastName = new FormControl();
  
  @Input() fName !: string;
  @Input() lName !: string;

  @Output() firstNameChanges = new EventEmitter<string>();
  @Output() lastNameChanges = new EventEmitter<string>();

  constructor() { }

  ngOnInit(): void {
    
    this.firstName.setValue(this.firstName);
    this.lastName.setValue(this.lastName);
    
    this.firstName.valueChanges.subscribe((event)=>{
      this.firstNameChanges.emit(event);
    });

    this.lastName.valueChanges.subscribe((event)=>{
      this.lastNameChanges.emit(event);
    })
  }

}
