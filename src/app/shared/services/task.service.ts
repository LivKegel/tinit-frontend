import { Injectable } from '@angular/core';

import { Observable, map } from 'rxjs';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Task } from '../interfaces/tracking.interface';
import { SelectedUserService } from './selected-user.service';
import { CsrfTokenService } from './Csrf-token.service';
import { API_URL } from './api-config';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  
  private apiUrl = `${API_URL}time_entries/`; // replace with your API URL

  constructor(private http: HttpClient, private selectedUserService: SelectedUserService, private csrfTokenService: CsrfTokenService) { 
    this.csrfTokenService.getCsrfToken();
  }

  getTasks(): Observable<Task[]> {
    const selectedUser = this.selectedUserService.getSelectedUser();
    const options = {
      params: new HttpParams().set('userId', selectedUser ? JSON.stringify(selectedUser.id) : '')
    };
    return this.http.get<{results: Task[]}>(this.apiUrl, options).pipe(
      map(response => response.results.map(task => {
        task.worked_on = task.worked_on.map(String)
        task.project = task.project.toString();
        task.newCreated = false;
        return task;
      }))
    );
  }
  createTask(task: Task): Observable<Task> {
    const headers = new HttpHeaders().set('X-CSRFToken', this.csrfTokenService.getCurrentToken() || '');
    
    return this.http.post<Task>(this.apiUrl, task, { headers });
  }
  updateTask(task: Task): Observable<Task> {
    const headers = new HttpHeaders().set('X-CSRFToken', this.csrfTokenService.getCurrentToken() || '');
    return this.http.put<Task>(this.apiUrl + task.id + '/', task, { headers });
  }
  deleteTask(task: Task): Observable<Task> {
    const headers = new HttpHeaders().set('X-CSRFToken', this.csrfTokenService.getCurrentToken() || '');
    return this.http.delete<Task>(this.apiUrl + task.id + '/', { headers });
  }


}