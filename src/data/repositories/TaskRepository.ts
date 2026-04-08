import { database } from '../database'; 
import TaskModel from '../database/TaskModel'; 
import { ITaskRepository } from '../../domain/repositories/ITaskRepository'; 
import { TaskEntity } from '../../domain/entities/Task'; 
import { Q } from '@nozbe/watermelondb'; 

export class TaskRepository implements ITaskRepository { 
  private collection = database.collections.get<TaskModel>('tasks'); 

  async getAll(): Promise<TaskEntity[]> { 
    const tasks = await this.collection.query().fetch(); 
    return tasks.map(this.mapToEntity); 
 } 

  async getByFilter(filter: 'all' | 'completed' | 'pending'): Promise<TaskEntity[]> { 
    let query; 
    if (filter === 'completed') { 
      query = this.collection.query(Q.where('completed', true)); 
 } else if (filter === 'pending') { 
      query = this.collection.query(Q.where('completed', false)); 
 } else { 
      query = this.collection.query(); 
 } 
    const tasks = await query.fetch(); 
    return tasks.map(this.mapToEntity); 
 } 

  async updateCompleted(id: string, completed: boolean): Promise<void> { 
    const task = await this.collection.find(id); 
    await database.write(async () => { 
      await task.update(record => { 
         record.completed = completed; 
 }); 
 }); 
 } 

  async bulkUpsert(tasks: TaskEntity[]): Promise<void> { 
    const existingTasks = await this.collection.query().fetch(); 
    const existingIds = new Set(existingTasks.map(t => t.id)); 

    await database.write(async () => { 
      const operations = tasks.map(task => { 
        if (existingIds.has(task.id.toString())) { 
           const existingTask = existingTasks.find(t => t.id === task.id.toString())!; 
           return existingTask.prepareUpdate(record => { 
             record.todo = task.todo; 
             record.completed = task.completed; 
 }); 
 } 
        return this.collection.prepareCreate(record => { 
          record._raw.id = task.id.toString(); 
          record.userId = task.userId; 
          record.todo = task.todo; 
          record.completed = task.completed; 
 }); 
 }); 
      await database.batch(...operations); 
 }); 
 } 

  async count(): Promise<number> { 
    return await this.collection.query().fetchCount(); 
 } 

  private mapToEntity(model: TaskModel): TaskEntity { 
    return { 
      id: model.id, 
      userId: model.userId, 
      todo: model.todo, 
      completed: model.completed, 
      createdAt: model.createdAt, 
      updatedAt: model.updatedAt, 
 }; 
 } 
 } 

