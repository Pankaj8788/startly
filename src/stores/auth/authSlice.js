import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { loginApi } from "./authApi";

export const authLogin = createAsyncThunk(
    'authLogin',
    async payload => {
      try {
        const response = await loginApi(payload);
        return response;
      } catch (error) {
        throw new Error(error);
      }
    },
  );



  const initialState = {
    name: 'authLogin',
    authData: [],
    authLoginLoading: false,
  };
  export const authSlice = createSlice({
    name: 'authLogin',
    initialState,
    reducers: {},
  
    extraReducers: (builder) => {
        builder
          .addCase(authLogin.pending, (state) => {
            state.authLoginLoading = true;
          })
          .addCase(authLogin.fulfilled, (state, action) => {
            state.authData = action.payload;
            state.authLoginLoading = false;
          })
          .addCase(authLogin.rejected, (state) => {
            state.authLoginLoading = false;
          })
          
      },
    },
  );
  
  export default authSlice.reducer;
  