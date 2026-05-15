import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Contact } from '../models/contact.model';

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ContactApiService {
  private http = inject(HttpClient);
  private readonly dataUrl = 'assets/data/contacts.json';

  getAll(): Observable<Contact[]> {
    return this.http.get<ApiResponse<Contact[]>>(this.dataUrl).pipe(
      map(res => res.data ?? [])
    );
  }
}
