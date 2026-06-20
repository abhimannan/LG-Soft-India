import { configureStore } from '@reduxjs/toolkit';
import todoReducers from "../features/TodosSlice/Todo"

// configureStore() it create the store {}
export const store = configureStore({
  reducer: todoReducers,
});

