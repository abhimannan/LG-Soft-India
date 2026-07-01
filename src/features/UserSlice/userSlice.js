
import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    username : "",
    password : ""
}

export const userSlice = createSlice({
    name : "UserSlice",
    initialState,
    reducers : {
      loginUser : (state,action)=> {// action contains type and payload
        state.username = action.payload.username;
        state.password = action.payload.password;

      },
      // logOut : (state,action)=> {
        
      // }
    }
});

// action creators for the reducers
export const {loginUser} = userSlice.actions;

export default userSlice.reducer;