// src/app/pages/kanban/kanban.ts
import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DragDropModule, CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';


import { TasksService } from '../../services/tasks';
import { Task } from '../../models/task.model';
import { TaskStatus } from '../../models/task-status.enum';

import { HeaderComponent } from '../../components/header/header';
import { TaskCardComponent } from '../../components/task-card/task-card';
import { TaskModalComponent } from '../../components/task-modal/task-modal';
import { SpinnerComponent } from '../../shared/spinner/spinner';
import { ToastComponent } from '../../shared/toast/toast';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-kanban',
  standalone: true,
  imports: [
    DragDropModule,
    CommonModule,
    FormsModule,
    HeaderComponent,
    TaskCardComponent,
    TaskModalComponent,
    SpinnerComponent,
    ToastComponent,

  ],
  template: `
    <app-spinner [show]="loading"></app-spinner>
    <app-toast [message]="toastMsg" type="error"></app-toast>

    <app-header (newTask)="openNew()"></app-header>
    <div class="toolbar">
      <div class="filter">
        <span class="label">Status</span>
        <select [(ngModel)]="statusFilter">
          <option value="ALL">Todos</option>
          <option [ngValue]="TaskStatus.TODO">TODO</option>
          <option [ngValue]="TaskStatus.DOING">DOING</option>
          <option [ngValue]="TaskStatus.DONE">DONE</option>
        </select>
      </div>

      <div class="hint">
        Mostrando: <b>{{ statusFilter === 'ALL' ? 'Todos' : statusFilter }}</b>
      </div>
    </div>

    <main class="board">
      <section class="col" *ngFor="let c of columns" [hidden]="statusFilter !== 'ALL' && statusFilter !== c.key">
      <div class="col-head">
        <h3>{{ c.title }}</h3>
        <span class="count">({{ count(c.key) }})</span>
      </div>

      <div
        class="stack"
        cdkDropList
        id="{{c.key}}"
        [cdkDropListData]="board[c.key]"
        [cdkDropListConnectedTo]="connectedIds"
        (cdkDropListDropped)="drop($event)"
        [cdkDropListDisabled]="statusFilter !== 'ALL' && statusFilter !== c.key">


        <div *ngFor="let t of filtered(c.key)" cdkDrag>
          <app-task-card [task]="t" (open)="openTask(t)"></app-task-card>
        </div>

        <div class="empty" *ngIf="filtered(c.key).length === 0">
          Solte aqui
        </div>
      </div>

        
      </section>
    </main>

    <app-task-modal
      [show]="showModal"
      [task]="selectedTask"
      (close)="closeModal()"
      (create)="createTask($event)"
      (update)="updateTask($event)"
      (remove)="deleteTask($event)">
    </app-task-modal>
  `,

  styleUrls: ['./kanban.scss']
})
export class KanbanComponent {
  loading = false;
  toastMsg: string | null = null;

  showModal = false;
  selectedTask: Task | null = null;
  TaskStatus = TaskStatus;
  statusFilter: 'ALL' | TaskStatus = 'ALL';

  labelStatus(v: 'ALL' | TaskStatus): string {
    if (v === 'ALL') return 'Todos';
    if (v === TaskStatus.TODO) return 'A Fazer';
    if (v === TaskStatus.DOING) return 'Em Progresso';
    return 'Concluído';
  }

  count(status: TaskStatus): number {
    return this.board[status].length;
  }

  filtered(status: TaskStatus): Task[] {
    if (this.statusFilter === 'ALL') return this.board[status];
    return this.statusFilter === status ? this.board[status] : [];
  }




  readonly columns: { key: TaskStatus; title: string }[] = [
    { key: TaskStatus.TODO, title: 'TODO' },
    { key: TaskStatus.DOING, title: 'DOING' },
    { key: TaskStatus.DONE, title: 'DONE' }
  ];

  board: Record<TaskStatus, Task[]> = {
    TODO: [],
    DOING: [],
    DONE: []
  };

  get connectedIds(): string[] {
    return this.columns.map(c => c.key);
  }

  constructor(private tasksService: TasksService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.load();
  }


  load(): void {
    this.toastMsg = null;
    this.loading = true;
    this.cdr.detectChanges();

    this.tasksService.list().subscribe({
      next: (data) => {
        const all = data ?? [];
        this.board.TODO = all.filter(t => t.status === TaskStatus.TODO);
        this.board.DOING = all.filter(t => t.status === TaskStatus.DOING);
        this.board.DONE = all.filter(t => t.status === TaskStatus.DONE);
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.toastMsg = 'Erro ao carregar tarefas.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  openNew(): void {
    this.selectedTask = null;
    this.showModal = true;
    this.cdr.detectChanges();
  }

  openTask(task: Task): void {
    this.selectedTask = task;
    this.showModal = true;
    this.cdr.detectChanges();
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedTask = null;
    this.cdr.detectChanges();
  }

  createTask(req: any): void {
    this.loading = true;
    this.cdr.detectChanges();

    this.tasksService.create(req).subscribe({
      next: () => {
        this.loading = false;
        this.closeModal();
        this.load();
      },
      error: () => {
        this.toastMsg = 'Erro ao criar tarefa.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  updateTask(evt: { id: Task['id']; req: any }): void {
    this.loading = true;
    this.cdr.detectChanges();

    this.tasksService.update(evt.id, evt.req).subscribe({
      next: (updated) => {
        this.replaceTask(updated);
        this.loading = false;
        this.closeModal();
        this.cdr.detectChanges();
      },
      error: () => {
        this.toastMsg = 'Erro ao atualizar tarefa.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  deleteTask(id: any): void {
    this.loading = true;
    this.cdr.detectChanges();

    this.tasksService.delete(id).subscribe({
      next: () => {
        this.loading = false;
        this.closeModal();
        this.load();
      },
      error: () => {
        this.toastMsg = 'Erro ao excluir tarefa.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  drop(event: CdkDragDrop<Task[]>): void {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
      this.cdr.detectChanges();
      return;
    }

    const toStatus = event.container.id as TaskStatus;

    transferArrayItem(
      event.previousContainer.data,
      event.container.data,
      event.previousIndex,
      event.currentIndex
    );

    const moved = event.container.data[event.currentIndex];
    moved.status = toStatus;
    this.cdr.detectChanges();

    this.tasksService.update(moved.id, { status: toStatus }).subscribe({
      next: (updated) => {
        this.replaceTask(updated);
        this.cdr.detectChanges();
      },
      error: () => {
        this.toastMsg = 'Erro ao mover tarefa.';
        this.load();
      }
    });
  }

  private replaceTask(task: Task): void {
    this.removeFromBoard(task.id);
    this.addBack(task);
  }

  private removeFromBoard(id: Task['id']): void {
    this.board.TODO = this.board.TODO.filter(t => t.id !== id);
    this.board.DOING = this.board.DOING.filter(t => t.id !== id);
    this.board.DONE = this.board.DONE.filter(t => t.id !== id);
  }

  private addBack(task: Task): void {
    this.board[task.status] = [task, ...this.board[task.status]];
  }
}
