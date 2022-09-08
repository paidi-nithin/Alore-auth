import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-user-dashboard-form',
  templateUrl: './user-dashboard-form.component.html',
  styleUrls: ['./user-dashboard-form.component.scss']
})
export class UserDashboardFormComponent implements OnInit {

  formControl = this.fb.group({
    campaign_name: [
      null,
      [Validators.required, Validators.pattern('^[a-zA-Z0-9_ ]*$')],
    ],
    type: ['', Validators.required],
    dailyIncFactor: [''],
    campaign_icon_unicode: ['', Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<UserDashboardFormComponent>,
    
  ) { }

  ngOnInit(): void {
  }

}
