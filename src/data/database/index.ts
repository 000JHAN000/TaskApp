import { Database } from '@nozbe/watermelondb'; 
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite'; 
import { schema } from './schema'; 
import TaskModel from './TaskModel'; 

const adapter = new SQLiteAdapter({ 
  dbName: 'TaskAppDB', 
  schema, 
  jsi: false, 
  onSetUpError: error => { 
    console.error('Database failed to load', error); 
 }
 }); 

export const database = new Database({ 
  adapter, 
  modelClasses: [
    TaskModel, 
], 
 }); 

