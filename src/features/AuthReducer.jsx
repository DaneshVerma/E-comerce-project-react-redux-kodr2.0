import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    username: "",
    password: "",
    email: "",
    isLoggedIn: false,
    isAdmin : false
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers:{
        addUser: (state, action) => {
            const {username, password, email} = action.payload;
            state.username = username;
            state.password = password;
            state.email = email;
            state.isLoggedIn = true;
        },
        delUser: (state) => {
            state.username = "";
            state.password = "";
            state.email = "";
            state.isLoggedIn = false;
            state.isAdmin = false;
        }
    }
   
})

export const {addUser, delUser} = authSlice.actions
export default authSlice.reducer