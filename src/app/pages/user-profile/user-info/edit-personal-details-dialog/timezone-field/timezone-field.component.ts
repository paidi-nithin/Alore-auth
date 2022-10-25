import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-timezone-field',
  templateUrl: './timezone-field.component.html',
  styleUrls: ['./timezone-field.component.scss']
})
export class TimezoneFieldComponent implements OnInit {

  timezone = new FormControl();
  @Input() timezoneValue !: string;
  @Output() timeZoneChanges = new EventEmitter<string>();

  constructor() { }

  ngOnInit(): void {
    this.timezone.setValue(this.timezoneValue);
    
    this.timezone.valueChanges.subscribe((event)=>{
      this.timeZoneChanges.emit(event);
    })
  }

}
