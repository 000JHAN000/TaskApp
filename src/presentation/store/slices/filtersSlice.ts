import { createSlice, PayloadAction } from '@reduxjs/toolkit'; 

export type FilterType = 'all' | 'completed' | 'pending'; 

interface FiltersState { 
  currentFilter: FilterType; 
 } 

const initialState: FiltersState = { 
  currentFilter: 'all', 
 }; 

const filtersSlice = createSlice({ 
  name: 'filters', 
  initialState, 
  reducers: { 
    setFilter(state, action: PayloadAction<FilterType>) { 
      state.currentFilter = action.payload; 
 }, 
 }, 
 }); 

export const { setFilter } = filtersSlice.actions; 
export default filtersSlice.reducer; 

