import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Contact } from '../../../models/contact.model';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})

export class ListComponent {
  @Input() contacts: Contact[] = [];
  @Input() activeContactId: number | null = null;
  @Input() searchQuery = '';
  @Output() select = new EventEmitter<Contact>();
  @Output() menuClick = new EventEmitter<Contact>();

  private readonly COLORS = [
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

  getPhoneTagColor(phone: string, index: number): string {
    return this.COLORS[index % this.COLORS.length];
  }

  getAvatarColor(contact: Contact): string {
    const idx = (contact.name.charCodeAt(0) + contact.lastname.charCodeAt(0)) % this.COLORS.length;
    return this.COLORS[idx];
  }

  trackById(_: number, contact: Contact): number {
    return contact.id;
  }
}
