import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Todo } from './todo.model';

@Injectable({
  providedIn: 'root',
})
export class HomeService {
  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}`;

  createTodos(data: Todo) {
    console.log('Service: Creating todo:', data);
    return this.http.post<Todo>(`${this.apiUrl}/notes`, data, {
      withCredentials: true,
    });
  }
  getTodos() {
    console.log('Service: Fetching todos');
    return this.http.get<Todo[]>(`${this.apiUrl}/notes`, {
      withCredentials: true,
    });
  }
}
