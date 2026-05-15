import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Contact } from '../../../models/contact.model';
import { ButtonComponent } from '../../atoms/button/button.component';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss'],
})

export class CardComponent {
  @Input({ required: true }) contact!: Contact;
  @Input() active = false;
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

  get initials(): string {
    return `${this.contact.name[0] ?? ''}${this.contact.lastname[0] ?? ''}`.toUpperCase();
  }

  get avatarColor(): string {
    const idx =
      (this.contact.name.charCodeAt(0) + this.contact.lastname.charCodeAt(0)) % this.COLORS.length;
    return this.COLORS[idx];
  }

  get phoneBadgeClass(): string {
    const n = this.contact.phones?.length ?? 0;
    if (n >= 3) return 'badge badge-3p';
    if (n === 2) return 'badge badge-2';
    return 'badge badge-1';
  }
  
  get phoneBadgeLabel(): string {
    const n = this.contact.phones?.length ?? 0;
    if (n >= 3) return `${n}+`;
    return `${n}`;
  }
}