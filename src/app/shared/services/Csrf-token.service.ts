import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_URL } from './api-config';

@Injectable({
  providedIn: 'root'
})
export class CsrfTokenService {
 


  private csrfToken: string = "";
  private apiUrl = `${API_URL}csrf/`;

  constructor(private http: HttpClient) {}

  getCsrfToken(): Promise<string> {
    if (this.csrfToken) {
      return Promise.resolve(this.csrfToken);
    }
    return this.http.get<{ csrfToken: string }>(this.apiUrl)
      .toPromise()
      .then(response => {
        if(response?.csrfToken){
        this.csrfToken = response.csrfToken;
        return this.csrfToken;
        }
        return "";
      })
      .catch(error => {
        // Fügen Sie hier Ihre Fehlerbehandlungslogik ein
        console.error('Error fetching CSRF token', error);
        return Promise.reject(error);
      });
  }

  getCurrentToken(): string | null {
    return this.csrfToken;
  }
}