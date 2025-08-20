import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, ReplaySubject, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private url: string= "http://localhost:8080/api/login";
  private authStatus = new ReplaySubject<boolean>(1);

  constructor(private http: HttpClient,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { 
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => { 
        const token = localStorage.getItem('token');
        const isLogged = !!token;
        this.authStatus.next(isLogged); 
        const currentUrl = this.router.url;
        if (isLogged && (currentUrl === '/' || currentUrl === '/login')) {
          this.router.navigate(['/home']);
      }
      });
    }
  }

  loginEmployee({email, password}: any): Observable<any>{
    return this.http.post<any>(this.url, {username: email, password}).pipe(tap(response =>{
      if(response.token){
        this.saveToken(response.token);
      }
    }))
  }

  saveToken(token: string): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('token', token);
      this.authStatus.next(true);
      this.router.navigate(['/home']);
    }
  }

  isLoggedIn(): Observable<boolean> {
    return this.authStatus.asObservable(); // 🔥 No emite hasta que haya un valor real
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('token');
      this.authStatus.next(false);
      this.router.navigate(['/login']);
    }
  }
}
