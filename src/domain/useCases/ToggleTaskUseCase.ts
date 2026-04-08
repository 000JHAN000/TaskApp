import { ITaskRepository } from '../repositories/ITaskRepository'; 

export class ToggleTaskUseCase { 
  constructor(private repository: ITaskRepository) { } 

  async execute(id: string, completed: boolean): Promise<void> { 
    await this.repository.updateCompleted(id, completed); 
 } 
 } 

