import { Injectable } from '@angular/core';
import { Contact } from '../models/contact.model';

const STORAGE_KEY = 'contacts_app_data';

@Injectable({ providedIn: 'root' })
export class LocalStorageService {

  getContacts(): Contact[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  saveContacts(contacts: Contact[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
  }

  clear(): void {
    localStorage.removeItem(STORAGE_KEY);
  }

  hasData(): boolean {
    return !!localStorage.getItem(STORAGE_KEY);
  }
}
