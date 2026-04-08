import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { TaskRepository } from '../../../data/repositories/TaskRepository';
import { SyncTasksUseCase } from '../../../domain/useCases/SyncTasksUseCase';
import { ToggleTaskUseCase } from '../../../domain/useCases/ToggleTaskUseCase';
import { TaskApiService } from '../../../data/services/TaskApiService';
import { TaskEntity } from '../../../domain/entities/Task';
import { RootState } from '../store';

const taskRepository = new TaskRepository();
const taskApiService = new TaskApiService();
const syncTasksUseCase = new SyncTasksUseCase(taskRepository, taskApiService);
const toggleTaskUseCase = new ToggleTaskUseCase(taskRepository);

interface TasksState { 
  items: TaskEntity[]; 
  status: 'idle' | 'loading' | 'failed' | 'syncing'; 
  error: string | null; 
  isConnected: boolean; 
 } 

const initialState: TasksState = { 
  items: [], 
  status: 'idle', 
  error: null, 
  isConnected: true, 
 }; 

export const fetchTasksFromDb = createAsyncThunk(
  'tasks/fetchFromDb', 
  async (_, { getState }) => { 
    const state = getState() as RootState; 
    const filter = state.filters.currentFilter; 
    return await taskRepository.getByFilter(filter); 
 }
); 

export const syncTasksAPI = createAsyncThunk(
  'tasks/syncAPI', 
  async (force: boolean, { dispatch }) => { 
    const result = await syncTasksUseCase.execute(force); 
    dispatch(fetchTasksFromDb()); 
    return result; 
 }
); 

export const toggleTaskStatus = createAsyncThunk(
  'tasks/toggleStatus', 
  async ({ id, completed }: { id: string; completed: boolean }, { dispatch }) => { 
    // Optimistic update should be done in reducer, but for simplicity here we just
    // execute and refresh from DB to ensure truth
    await toggleTaskUseCase.execute(id, completed);
    dispatch(fetchTasksFromDb());
    return { id, completed };
  }
);

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setConnected(state, action: PayloadAction<boolean>) {
      state.isConnected = action.payload;
    },
    // Optimistic update support
    optimisticToggle(state, action: PayloadAction<{ id: string; completed: boolean }>) {
      const task = state.items.find(t => t.id === action.payload.id);
      if (task) {
         task.completed = action.payload.completed;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(syncTasksAPI.pending, (state) => {
        state.status = 'syncing';
      })
      .addCase(syncTasksAPI.fulfilled, (state) => {
        state.status = 'idle';
      })
      .addCase(syncTasksAPI.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Error syncing';
      })
      .addCase(fetchTasksFromDb.pending, (state) => {
        if (state.items.length === 0) state.status = 'loading';
      })
      .addCase(fetchTasksFromDb.fulfilled, (state, action) => {
        state.status = 'idle';
        state.items = action.payload;
      });
  },
});

export const { setConnected, optimisticToggle } = tasksSlice.actions;
export default tasksSlice.reducer;

