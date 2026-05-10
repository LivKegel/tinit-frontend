import { Injectable } from '@angular/core';
import { User } from '../interfaces/tracking.interface';


@Injectable({
  providedIn: 'root'
})
export class SelectedUserService {
  private localStorageKey = 'selectedUser';

  setSelectedUser(user: User): void {
    localStorage.setItem(this.localStorageKey, JSON.stringify(user));
  }

  getSelectedUser(): User | null {
    const userJson = localStorage.getItem(this.localStorageKey);
    return userJson ? JSON.parse(userJson) : null;
  }
}