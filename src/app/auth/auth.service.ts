import { Injectable } from '@angular/core';
import { UsersService } from '../users/users.service';
import { API_URL } from '../app.config';
import { HttpClient } from '@angular/common/http';
import { Observable, of, switchMap, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenKey = 'accessToken';
  constructor(
    private http: HttpClient
  ) { }
  //  {"email":"johnConnor12@test11.com","password":"test1"}
  loginUser(email: string, password: string): Observable<string> {
    debugger;
    return this.http.post<string>(`${API_URL.AUTH}/login`, { email, password }).pipe(tap((response: any) => {
      debugger;
      this.setCookie(this.tokenKey, response.accessToken, 1); 
      return of(true);
    }));
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  logout(): Observable<boolean> {
    document.cookie = `${this.tokenKey}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    // this.userSubject.next(null);
    return of(true);
  }

  getToken(): string | null {
    return this.getCookie(this.tokenKey);
  }

  private setCookie(name: string, value: string, days: number): void {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = `${name}=${value}; expires=${expires}; path=/; Secure; SameSite=Strict`;
  }

  private getCookie(name: string): string | null {
    return document.cookie.split('; ')
      .find(row => row.startsWith(`${name}=`))
      ?.split('=')[1] ?? null;
  }

}
