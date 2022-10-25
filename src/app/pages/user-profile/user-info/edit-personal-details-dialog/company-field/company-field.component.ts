import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-company-field',
  templateUrl: './company-field.component.html',
  styleUrls: ['./company-field.component.scss']
})
export class CompanyFieldComponent implements OnInit {
  
  companyName = new FormControl();
  @Input() company !: string;
  @Output() companyNameChanges = new EventEmitter<string>();

  constructor() { }

  ngOnInit(): void {
    this.companyName.setValue(this.company);
    
    this.companyName.valueChanges.subscribe((event)=>{
      this.companyNameChanges.emit(event);
    })
  }

}
