import { TaskStatus } from './task-status.enum';
import { TaskPriority } from './task-priority.enum';

export interface Task {
  id: number | string;
  title: string;
  description?: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  createdAt?: string;
}

export interface CreateTaskRequest {
  title: string;
  description?: string | null;
  dueDate: string;
  priority: TaskPriority;
}

export interface UpdateTaskRequest {
  title?: string | null;
  description?: string | null;
  status?: TaskStatus | null;
}
