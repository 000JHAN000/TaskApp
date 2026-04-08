import { appSchema, tableSchema } from '@nozbe/watermelondb'; 

export const schema = appSchema({ 
  version: 1, 
  tables: [
    tableSchema({ 
      name: 'tasks', 
      columns: [
        { name: 'user_id', type: 'number' }, 
        { name: 'todo', type: 'string' }, 
        { name: 'completed', type: 'boolean' }, 
        { name: 'created_at', type: 'number' }, 
        { name: 'updated_at', type: 'number' }
]
 }) 
]
 }); 

