import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, timeout, catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';

  constructor(private http: HttpClient) {}

  getData(): Observable<any[]> {

    return this.http.get<any[]>(this.apiUrl).pipe(

      timeout(10000),

      catchError(error => {
        console.error('API Error:', error);

        return throwError(() => error);
      })

    );
  }
}