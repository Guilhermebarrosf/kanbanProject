// src/app/shared/toast/toast.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast.html',
  styleUrl: './toast.scss'
})
export class ToastComponent {
  @Input() message: string | null = null;
  @Input() type: 'error' | 'info' = 'info';

  clear() {
    this.message = null;
  }
}
