// src/app/services/tasks.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { API_CONFIG } from '../core/api/api.config';
import { CreateTaskRequest, Task, UpdateTaskRequest } from '../models/task.model';
import { TaskStatus } from '../models/task-status.enum';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TasksService {
  private readonly baseUrl = `${API_CONFIG.baseUrl}${API_CONFIG.tasksPath}`;

  constructor(private http: HttpClient) {}

  list(status?: TaskStatus): Observable<Task[]> {
    let params = new HttpParams();
    if (status) params = params.set('status', status);
    return this.http.get<Task[]>(this.baseUrl, { params });
  }

  create(req: CreateTaskRequest): Observable<Task> {
    return this.http.post<Task>(this.baseUrl, req);
  }

  update(id: number | string, req: UpdateTaskRequest): Observable<Task> {
    return this.http.put<Task>(`${this.baseUrl}/${id}`, req);
  }

  delete(id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
