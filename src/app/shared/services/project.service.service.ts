import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map, shareReplay, EMPTY } from 'rxjs';

import { Project } from '../interfaces/tracking.interface';
import { SelectedUserService } from './selected-user.service';
import { CsrfTokenService } from './Csrf-token.service';
import { API_URL } from './api-config';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private apiUrl = `${API_URL}projects/`;
  private cache$: Observable<Project[]>;
  constructor(private http: HttpClient, private selectedUserService: SelectedUserService, private csrfTokenService: CsrfTokenService) { 
    this.csrfTokenService.getCsrfToken();
    this.cache$ = EMPTY;
  }

  getProjects(): Observable<Project[]> {
    if (this.cache$ == EMPTY) {
      this.cache$ = this.requestProjects().pipe(
        shareReplay(1)
      );
    }

    return this.cache$;
  }

  private requestProjects(): Observable<Project[]> {
    const selectedUser = this.selectedUserService.getSelectedUser();
    const options = {
      params: new HttpParams().set('userId', selectedUser ? JSON.stringify(selectedUser.id) : '')
    };
    return this.http.get<ApiResponse>(this.apiUrl, options).pipe(
      map(response => response.results.map(project => {
        project.worked_on = project.worked_on.map(String)
        return project;
        }))
    );
  }

  createProject(project: Project): Observable<Project> {
    const headers = new HttpHeaders().set('X-CSRFToken', this.csrfTokenService.getCurrentToken() || '');
    return this.http.post<Project>(this.apiUrl, project, { headers });
  }
  
  updateProject(project: Project): Observable<Project> {
    const headers = new HttpHeaders().set('X-CSRFToken', this.csrfTokenService.getCurrentToken() || '');
    return this.http.put<Project>(this.apiUrl + project.id + '/', project, { headers });
  }
  
  deleteProject(project: Project): Observable<Project> {
    const headers = new HttpHeaders().set('X-CSRFToken', this.csrfTokenService.getCurrentToken() || '');
    return this.http.delete<Project>(this.apiUrl + project.id + '/', { headers });
  }

}
interface ApiResponse {
  results: Project[];
}
