
import { Injectable } from '@angular/core';
import { Project } from '../models/project';
import { map, Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  /*findAll(): Observable<Project[]> {
    console.log(this.http.get<Project[]>(this.baseUrl))
    return this.http.get<Project[]>(this.baseUrl).pipe(
      map((employees: any) => employees as Project[])
    );

  }*/

  private apiUrl = 'http://localhost:8080/api/projects';
  constructor(private http: HttpClient) { }

  findAll(): Observable<Project[]> {
    // return of(this.projects);
    return this.http.get<Project[]>(this.apiUrl);
  }
  findAllPageable(page: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/page/${page}`)
  }
  findById(id_project: string): Observable<Project> {
    return this.http.get<Project>(`${this.apiUrl}/${id_project}`);
  }
  create(project: Project): Observable<Project> {
    return this.http.post<Project>(this.apiUrl, project);
  }

  update(project: Project): Observable<Project> {
    return this.http.put<Project>(`${this.apiUrl}/${project.id_project}`, project);
  }

  delete(id_project: string): Observable<void> {
    console.log(id_project);
    return this.http.delete<void>(`${this.apiUrl}/${id_project}`);
  }

}
