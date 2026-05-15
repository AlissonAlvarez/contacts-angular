import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Contact } from '../../../models/contact.model';
import { ListComponent } from '../list/list.component';
import { ButtonComponent } from '../../atoms/button/button.component';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, ListComponent, ButtonComponent],
  templateUrl: './container.component.html',
  styleUrls: ['./container.component.scss'],
})

export class ContainerComponent {
  @Input() contacts: Contact[] = [];
  @Input() state: 'loading' | 'success' | 'error' | 'empty' = 'loading';
  @Input() error = '';
  @Input() activeContactId: number | null = null;
  @Input() searchQuery = '';

  @Output() create = new EventEmitter<void>();
  @Output() select = new EventEmitter<Contact>();
  @Output() menuClick = new EventEmitter<Contact>();
}
