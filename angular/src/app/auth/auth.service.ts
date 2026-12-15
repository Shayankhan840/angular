import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { User } from './auth.model';

import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}`;

  login(user: User) {
    return this.http.post<User>(`${this.apiUrl}/auth/sign-in`, user, {
      withCredentials: true,
    });
  }
  
  logout() {
    return this.http.post(`${this.apiUrl}/auth/sign-out`, {}, { withCredentials: true });
  }

  register(user: User) {
    return this.http.post<User>(`${this.apiUrl}/users/sign-up`, user, {
      withCredentials: true,
    });
  }
}
