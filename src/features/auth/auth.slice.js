import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


const initialState = {

}


const authSlice = createSlice({
    name : "auth",
    initialState,
    reducers : {},
});


export const authReducer = authSlice.reducer;