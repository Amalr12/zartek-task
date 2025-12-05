import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
    name: "counter",
    initialState:
    {
        items: {}

    },

    reducers: {
        increment: (state, action) => {

            const id = action.payload;
            state.items[id] = (state.items[id] || 0) + 1;
        },
        decrement: (state, action) => {
            const id = action.payload;
          state.items[id] = Math.max((state.items[id] || 0) - 1, 0);
        }
    }
})

export const { increment, decrement } = counterSlice.actions
export default counterSlice.reducer