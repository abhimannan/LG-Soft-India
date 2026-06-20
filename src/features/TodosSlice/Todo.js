import { createSlice,nanoid } from '@reduxjs/toolkit';
import { react } from 'react';

const initialState = {
  todos : [{
    id : "123",
    task : "DSA",
    isDone : false
  }]
};

export const todoSlice = createSlice({
    name : "TodosSlice",
    initialState,
    reducers : { // state => todos is stored
         addTask : (state,action)=> {
            let newTask = {
                id : nanoid(),
                task : action.payload,
                isDone : false
            }
            // [...todos,newTask]
            state.todos.push(newTask);// direct mutation
         },
         deleteTodo : (state,action)=> {
            // action.payload
            state.todos = state.todos.filter((todo)=> todo.id !== action.payload);

         },
         // to make the task as done marked
         markAsDone : (state,action)=> {
            // action.payload
            state.todos = state.todos.map((todo)=> {
                if(todo.id === action.payload) {
                    todo.isDone = true;
                }
            });
         }
    }
});

// automatically action creators for the reducers(fnx create action objects)
export const {addTask,deleteTodo,markAsDone} = todoSlice.actions;

export default todoSlice.reducer;
