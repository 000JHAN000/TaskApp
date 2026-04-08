import { Model } from '@nozbe/watermelondb'; 
import { field, date, readonly } from '@nozbe/watermelondb/decorators'; 

export default class TaskModel extends Model { 
  static table = 'tasks'; 

  @field('user_id') userId!: number; 
  @field('todo') todo!: string; 
  @field('completed') completed!: boolean; 
  @readonly @date('created_at') createdAt!: Date; 
  @readonly @date('updated_at') updatedAt!: Date; 
 } 

