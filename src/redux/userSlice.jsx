import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    user: []
}

const fetchApi = 'https://jsonplaceholder.typicode.com/users'

export const getAllUsers = createAsyncThunk(
    'get/all/users', async () => {
        const response = await axios.get(fetchApi)
        return response.data
    }
)

export const userSlcie = createSlice({
    name: "users",
    initialState,
    reducers: {

    },
    extraReducers: (builder) => {
        builder.addCase(getAllUsers.fulfilled, (state, action) => {
            state.user = action.payload
        })
    }
})

export const { } = userSlcie.actions
export default userSlcie.reducer