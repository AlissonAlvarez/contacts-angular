import { Injectable, inject, signal, computed } from '@angular/core';
import { Contact } from '../models/contact.model';
import { ContactApiService } from './contact-api.service';
import { LocalStorageService } from './local-storage.service';
import { catchError, of } from 'rxjs';

export type AppState = 'loading' | 'success' | 'error' | 'empty';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private api = inject(ContactApiService);
  private store = inject(LocalStorageService);
  private _contacts = signal<Contact[]>([]);
  private _state = signal<AppState>('loading');
  private _error = signal<string | null>(null);

  readonly contacts = this._contacts.asReadonly();
  readonly state = this._state.asReadonly();
  readonly error = this._error.asReadonly();
  readonly isEmpty = computed(() => this._contacts().length === 0 && this._state() !== 'loading');

  loadContacts(): void {
    this._state.set('loading');

    if (this.store.hasData()) {
      const cached = this.store.getContacts();
      this._contacts.set(cached);
      this._state.set(cached.length ? 'success' : 'empty');
    } else {
      this.api
        .getAll()
        .pipe(
          catchError((err) => {
            this._state.set('error');
            this._error.set(err.message);
            return of(null);
          }),
        )
        .subscribe((contacts) => {
          if (contacts !== null) {
            this._contacts.set(contacts);
            this.store.saveContacts(contacts); // Persistir para futuras cargas
            this._state.set(contacts.length ? 'success' : 'empty');
          }
        });
    }
  }

  createLocal(data: Omit<Contact, 'id' | 'createdAt'>): Contact {
    const currentContacts = this._contacts();
    const nextId = currentContacts.length > 0 ? Math.max(...currentContacts.map((c) => c.id)) + 1 : 1;
    const contact: Contact = {
      ...data,
      id: nextId,
      createdAt: new Date().toISOString(),
    };

    this._contacts.update((list) => [...list, contact]);
    this.store.saveContacts(this._contacts());
    this._state.set('success');

    return contact;
  }

  updateLocal(id: number, data: Partial<Contact>): void {
    this._contacts.update((list) => list.map((c) => (c.id === id ? { ...c, ...data } : c)));
    this.store.saveContacts(this._contacts());
  }

  deleteLocal(id: number): void {
    this._contacts.update((list) => list.filter((c) => c.id !== id));
    this.store.saveContacts(this._contacts());
    if (this._contacts().length === 0) this._state.set('empty');
  }
}
