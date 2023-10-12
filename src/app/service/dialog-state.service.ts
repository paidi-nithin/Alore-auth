import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DialogStateService {

  constructor() { }

  getDialogState(): boolean {
    const state = localStorage.getItem('dialogState');
    return state === 'true';
  }

  setDialogState(state: boolean): void {
    localStorage.setItem('dialogState', state.toString());
  }
}
