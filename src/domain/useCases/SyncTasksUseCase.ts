import { ITaskRepository } from '../repositories/ITaskRepository';
import { TaskEntity } from '../entities/Task';

export interface SyncResult {
  synced: boolean;
  reason?: string;
  count?: number;
}

export interface ITaskApiService {
  fetchTasks(): Promise<TaskEntity[]>;
}

export class SyncTasksUseCase {
  constructor(
    private repository: ITaskRepository,
    private apiService: ITaskApiService
  ) {}

  async execute(force: boolean = false): Promise<SyncResult> {
    try {
      const localCount = await this.repository.count();
      if (localCount > 0 && !force) {
        return { synced: false, reason: 'already_synced' };
      }

      const apiTasks = await this.apiService.fetchTasks();
      await this.repository.bulkUpsert(apiTasks);
      return { synced: true, count: apiTasks.length };
    } catch (e) {
      console.error('Error in SyncTasksUseCase:', e);
      throw e;
    }
  }
}

