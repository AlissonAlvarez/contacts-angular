import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Contact } from '../models/contact.model';
import { ContactService } from '../services/contact.service';
import { HeaderComponent } from '../components/organisms/header/header.component';
import { ContainerComponent } from '../components/organisms/container/container.component';
import { ModalComponent } from '../components/organisms/modal/modal.component';
import { FormComponent } from '../components/organisms/form/form.component';
type Panel = 'none' | 'create' | 'edit' | 'view';

@Component({
  selector: 'app-contacts-page',
  standalone: true,
  imports: [CommonModule, ContainerComponent, FormComponent, HeaderComponent, ModalComponent],
  templateUrl: './contacts.html',
  styleUrls: ['./contacts.scss'],
})

export class ContactsPageComponent implements OnInit {
 
  private svc = inject(ContactService);

  searchQuery = signal('');
  activePanel = signal<Panel>('none');
  selectedContact = signal<Contact | null>(null);

  readonly contacts = this.svc.contacts;
  readonly appState = this.svc.state;
  readonly appError = this.svc.error;
  readonly filtered = computed(() => {
    const q = this.searchQuery().toLowerCase().trim();
    if (!q) return this.contacts();
    return this.contacts().filter((c) =>
      `${c.name} ${c.lastname} ${c.email}`.toLowerCase().includes(q),
    );
  });

  ngOnInit(): void {
    this.svc.loadContacts();
  }

  openCreate(): void {
    this.selectedContact.set(null);
    this.activePanel.set('create');
  }

  openView(contact: Contact): void {
    this.selectedContact.set(contact);
    this.activePanel.set('view');
  }

  openEdit(contact: Contact): void {
    this.selectedContact.set(contact);
    this.activePanel.set('edit');
  }

  closePanel(): void {
    this.activePanel.set('none');
    this.selectedContact.set(null);
  }

  async onSave(payload: Partial<Contact>): Promise<void> {
    const panel = this.activePanel();
    try {
      if (panel === 'create') {
        this.svc.createLocal(payload as Omit<Contact, 'id' | 'createdAt'>);
      } else if (panel === 'edit' && this.selectedContact()) {
        this.svc.updateLocal(this.selectedContact()!.id, payload);
      }
      this.closePanel();
    } catch (e: any) {
      console.error('Error saving contact:', e.message);
    }
  }

  async onDelete(contact: Contact): Promise<void> {
    if (!confirm(`¿Eliminar a ${contact.name} ${contact.lastname}?`)) return;
    this.svc.deleteLocal(contact.id);
    this.closePanel();
  }

  onMenuClick(contact: Contact): void {
    this.openEdit(contact);
  }

  onSearchChange(value: string): void {
    this.searchQuery.set(value);
  }

  get formMode(): 'create' | 'edit' {
    return this.activePanel() as 'create' | 'edit';
  }

  get detailAvatarColor(): string {
    const contact = this.selectedContact();
    if (!contact) return '#2563eb';
    const COLORS = [
      '#6C8EBF',
      '#8E7DBE',
      '#5FA8D3',
      '#C06C84',
      '#6B9080',
      '#7BAE7F',
      '#D08C60',
      '#5C7C8A',
      '#B08968',
      '#7F6A93',
    ];
    const idx = (contact.name.charCodeAt(0) + contact.lastname.charCodeAt(0)) % COLORS.length;
    return COLORS[idx];
  }

  isActive(contact: Contact): boolean {
    return this.selectedContact()?.id === contact.id;
  }

  trackById(_: number, c: Contact): number {
    return c.id;
  }
}
