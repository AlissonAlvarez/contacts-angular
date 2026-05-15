import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Contact } from '../../../models/contact.model';

@Component({
  selector: 'app-container',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss']
})

export class ModalComponent {
  @Input() activePanel!: 'none' | 'view' | 'create' | 'edit';
  @Input() selectedContact: Contact | null = null;
  @Input() detailAvatarColor = '';
  @Output() edit = new EventEmitter<Contact>();
  @Output() close = new EventEmitter<void>();
}