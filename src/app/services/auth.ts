import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/register';
  private ordineUrl = 'http://localhost:8080/api/ordini';

  constructor(private http: HttpClient) {}

  register(data: any) {
    return this.http
      .post<{ token: string; username: string; role: string }>(this.apiUrl, data)
      .pipe(
        tap((res) => {
          localStorage.setItem('token', res.token);
        })
      );
  }

  creaOrdine(ingredienti: string[]): Observable<any> {
    const payload = { ingredienti };
    return this.http.post<any>(this.ordineUrl, payload);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  private loginUrl = 'http://localhost:8080/api/login';

  login(data: { username: string; password: string }) {
    return this.http
      .post<{ token: string; username: string; role: string }>(this.loginUrl, data)
      .pipe(
        tap((res) => {
          localStorage.setItem('token', res.token);
        })
      );
  }
}
