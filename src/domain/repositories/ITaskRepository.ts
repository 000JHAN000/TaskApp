import { TaskEntity } from '../entities/Task'; 

export interface ITaskRepository { 
  getAll(): Promise<TaskEntity[]>; 
  getByFilter(filter: 'all' | 'completed' | 'pending'): Promise<TaskEntity[]>; 
  updateCompleted(id: string, completed: boolean): Promise<void>; 
  bulkUpsert(tasks: TaskEntity[]): Promise<void>; 
  count(): Promise<number>; 
}

