import { TaskEntity } from '../../domain/entities/Task';

export interface ITaskApiService {
  fetchTasks(): Promise<TaskEntity[]>;
}

export class TaskApiService implements ITaskApiService {
  private readonly URL = 'https://dummyjson.com/todos?limit=150';

  async fetchTasks(): Promise<TaskEntity[]> {
    const response = await fetch(this.URL);
    if (!response.ok) {
      throw new Error(`Failed to fetch tasks from API: ${response.statusText}`);
    }
    const data = await response.json();
    return data.todos.map((t: any) => ({
      id: t.id.toString(),
      userId: t.userId,
      todo: t.todo,
      completed: t.completed,
      createdAt: new Date(),
      updatedAt: new Date()
    }));
  }
}
