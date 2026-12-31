import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Todo, CreateTodo } from './todo.model';
import { map } from 'rxjs';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class HomeService {
  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}`;

  // createTodos(data: CreateTodo) {
  //   console.log('Service: Creating todo:', data);
  //   return this.http.post<Todo>(`${this.apiUrl}/notes`, data, {
  //     withCredentials: true,
  //   });
  // }

  updateTodo(todo: Todo) {
    console.log('Service: updating Notes');
    return this.http.patch<{ notes?: Todo }>(`${this.apiUrl}/notes/${todo.id}`, todo, {
      withCredentials: true,
    })
  }

  createTodo(todo: CreateTodo) {
    console.log('Service: updating Notes')

    return this.http
      .post<{ notes?: number | string; data?: number | string }>(`${this.apiUrl}/notes`, todo, {
        withCredentials: true,
      })
      .pipe(map((res) => Number(res.notes ?? res.data)));

  }

  getTodos(search: string) {

    const params = new HttpParams()
      .set('search', search);

    return this.http
      .get<{ notes: { totalItems: number; data: Todo[] } }>(
        `${this.apiUrl}/notes`,
        {
          params,
          withCredentials: true,
        }
      )
      .pipe(
        map((res) => res.notes)
      );
  }
  deleteTodo(todo: Todo) {
    console.log('Service: Delete todos');
    return this.http.delete<{}>(`${this.apiUrl}/notes/${todo.id}`, {
      withCredentials: true,
    })
  }
}
