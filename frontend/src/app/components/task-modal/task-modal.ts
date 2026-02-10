import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Task, CreateTaskRequest, UpdateTaskRequest } from '../../models/task.model';
import { TaskPriority } from '../../models/task-priority.enum';
import { TaskStatus } from '../../models/task-status.enum';

@Component({
  selector: 'app-task-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="overlay" *ngIf="show">
      <div class="modal">
        <div class="top">
          <h3>{{ task ? 'Editar Tarefa' : 'Nova Tarefa' }}</h3>
          <button type="button" class="x" (click)="close.emit()">×</button>
        </div>

        <form [formGroup]="form" (ngSubmit)="submit()">
          <label>
            Título *
            <input type="text" formControlName="title" [class.invalid]="form.controls.title.touched && form.controls.title.invalid" />
          </label>

          <label>
            Descrição
            <textarea rows="3" formControlName="description"></textarea>
          </label>

          <div class="row">
            <label>
              Data limite *
              <input type="datetime-local" formControlName="dueDate" [class.invalid]="form.controls.dueDate.touched && form.controls.dueDate.invalid" />
            </label>

            <label>
              Prioridade
              <select formControlName="priority">
                <option *ngFor="let p of priorities" [value]="p">{{ p }}</option>
              </select>
            </label>
          </div>

          <label *ngIf="task">
            Status
            <select formControlName="status">
              <option *ngFor="let s of statuses" [value]="s">{{ s }}</option>
            </select>
          </label>

          <div class="actions">
            <button class="btn" type="submit">{{ task ? 'Salvar' : 'Criar' }}</button>
            <button class="btn secondary" type="button" (click)="close.emit()">Cancelar</button>
            <button *ngIf="task" class="btn danger" type="button" (click)="remove.emit(task.id)">Excluir</button>
          </div>

          <small class="hint">* Obrigatório: título e data limite</small>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .overlay { position:fixed; inset:0; background:rgba(0,0,0,0.28); display:flex; justify-content:center; align-items:center; padding:16px; z-index:1000; }
    .modal { width:100%; max-width:560px; background:#fff; border-radius:14px; border:1px solid #eee; padding:14px; }
    .top { display:flex; justify-content:space-between; align-items:center; }
    .x { border:none; background:transparent; font-size:22px; cursor:pointer; }
    label { display:flex; flex-direction:column; gap:6px; margin-top:10px; font-size:13px; }
    input, textarea, select { border:1px solid #ddd; border-radius:10px; padding:8px; font-size:14px; }
    .invalid { border-color:#cc3b3b; }
    .row { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
    @media (max-width:520px){ .row{ grid-template-columns:1fr; } }
    .actions { display:flex; flex-wrap:wrap; gap:10px; margin-top:14px; }
    .btn { padding:8px 12px; border-radius:10px; border:1px solid #ddd; background:#111; color:#fff; cursor:pointer; }
    .btn.secondary { background:#fff; color:#111; }
    .btn.danger { background:#8b1e1e; border-color:#8b1e1e; }
    .hint { display:block; margin-top:10px; color:#666; }
  `]
})
export class TaskModalComponent {
  private fb = inject(FormBuilder);

  @Input() show = false;
  @Input() task: Task | null = null;

  @Output() close = new EventEmitter<void>();
  @Output() create = new EventEmitter<CreateTaskRequest>();
  @Output() update = new EventEmitter<{ id: Task['id']; req: UpdateTaskRequest }>();
  @Output() remove = new EventEmitter<Task['id']>();

  priorities = Object.values(TaskPriority);
  statuses = Object.values(TaskStatus);

  form = this.fb.group({
    title: ['', [Validators.required]],
    description: [''],
    dueDate: ['', [Validators.required]],
    priority: [TaskPriority.MEDIUM, [Validators.required]],
    status: [TaskStatus.TODO]
  });

  ngOnChanges(): void {
    if (this.task) {
      this.form.patchValue({
        title: this.task.title,
        description: this.task.description ?? '',
        dueDate: this.toDatetimeLocal(this.task.dueDate),
        priority: this.task.priority,
        status: this.task.status
      });
    } else {
      this.form.reset({
        title: '',
        description: '',
        dueDate: '',
        priority: TaskPriority.MEDIUM,
        status: TaskStatus.TODO
      });
    }
  }

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const v = this.form.value;

    if (!this.task) {
      const req: CreateTaskRequest = {
        title: String(v.title),
        description: v.description ? String(v.description) : null,
        dueDate: new Date(String(v.dueDate)).toISOString(),
        priority: v.priority as TaskPriority
      };
      this.create.emit(req);
      return;
    }

    const req: UpdateTaskRequest = {
      title: v.title ? String(v.title) : null,
      description: v.description ? String(v.description) : null,
      status: v.status as TaskStatus
    };

    this.update.emit({ id: this.task.id, req });
  }

  private toDatetimeLocal(iso: string): string {
    const d = new Date(iso);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const mi = String(d.getMinutes()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}T${hh}:${mi}`;
  }
}
