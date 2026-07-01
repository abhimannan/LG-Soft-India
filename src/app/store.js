import { configureStore } from '@reduxjs/toolkit';
import todoReducers from "../features/TodosSlice/Todo";
import userReducer from "../features/UserSlice/userSlice";
import employeeReducer from "../features/Employeslice/Employe";


// configureStore() it create the store {}
export const store = configureStore({
  reducer: {
    todos : todoReducers,
    user : userReducer,
    employee : employeeReducer
  }
});
