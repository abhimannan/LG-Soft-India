
import { createSlice } from '@reduxjs/toolkit'
import { act } from 'react';

const initialState = {
  employees : []
}

export const employeSlice = createSlice({
    name : "Employeslice",
    initialState,
    reducers : {
      addEmployee: (state, action) => {
            // state.employees.push({
            //     employeename: action.payload.employeename,
            //     employeeId: action.payload.employeeId
            // });
            state.employees.push(action.payload);
        }
    }
});

// action creators for the reducers
export const {addEmployee} = employeSlice.actions;

export default employeSlice.reducer;