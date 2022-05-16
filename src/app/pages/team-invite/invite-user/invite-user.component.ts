import { Component, Input, OnInit, Output } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { AuthService } from 'src/app/service/auth.service';
import { EventEmitter } from '@angular/core';

@Component({
  selector: 'app-invite-user',
  templateUrl: './invite-user.component.html',
  styleUrls: ['./invite-user.component.scss'],
})
export class InviteUserComponent implements OnInit {
  
  formControl = this.fb.group({
    searchFilter: [null],
    selectAll: [true]
  });
  filteredUser: any[] = [];
  selectedUSer: any[] = []
  @Input()teammates: any[] = [];
  @Output() updateUserSelection : EventEmitter<any> = new EventEmitter();

  constructor(
    private authService: AuthService,
    private fb: FormBuilder,
  ) {}

  ngOnInit(): void {
    // on search filter changes
    const searchFilter = this.formControl.controls['searchFilter']
    searchFilter.valueChanges.subscribe((value) => {
      this.filteredUser = this.teammates.filter((obj) => {
        return obj.name.fullName.toLowerCase().includes(
          value.toLowerCase()
        )
      })
    })
    this.selectedUSer = this.teammates
    this.updateUserSelection.emit(this.selectedUSer)
  }

  getInitial(name: string): string {
    const initial = name.split(' ');
    if (initial.length < 2) {
      return name.slice(0, 2);
    }

    let finalInitial = '';
    for (const name of initial) {
      finalInitial += name[0];
    }
    return finalInitial.slice(0, 2);
  }

  setAll(): void {
    const selectionControl = this.formControl.controls['selectAll'].value
    this.teammates.forEach((obj : any) => {
      if (!obj.registered) {
        obj.selected = selectionControl
      }
    });
    this.selectedUSer = selectionControl ? this.teammates : []
    this.emitValue()
  }

  onSelectUser(selectedData : any): void {
    const isDataSelected = this.selectedUSer.filter((obj) => {
      return obj.id === selectedData.id
    })
    if (isDataSelected.length <= 0 && selectedData.selected) {
      this.selectedUSer.push(selectedData)
    } else {
      this.selectedUSer = this.selectedUSer.filter((obj) => {
        return obj.id !== selectedData.id
      })
    }
    this.emitValue()
  }

  emitValue() {
    const selectedData = this.selectedUSer.filter((obj) => {
      if (!obj.registered && obj.selected) {
        return obj
      }
    })
    this.updateUserSelection.emit(selectedData)
  }

  get getUserList(): any[] {
    const filterControl = this.formControl.controls['searchFilter'].value
    return this.filteredUser.length <= 0 && !filterControl ?
    this.teammates : this.filteredUser
  }
}
