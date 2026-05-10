import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, shareReplay, EMPTY } from 'rxjs';

import { User } from '../interfaces/tracking.interface';
import { API_URL } from './api-config';


@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = `${API_URL}users/`;  // replace with your API URL
  private cache$: Observable<User[]>;

  constructor(private http: HttpClient) {
    this.cache$ = EMPTY;
   }

  getUser(): Observable<User[]> {
    if (this.cache$ == EMPTY) {
      this.cache$ = this.requestUsers().pipe(
        shareReplay(1)
      );
    }

    return this.cache$;
  }

  private requestUsers(): Observable<User[]> {
    return this.http.get<ApiResponse>(this.apiUrl).pipe(
      map(response => response.results)
    );
  }
  
}
interface ApiResponse {
  results: User[];
}
