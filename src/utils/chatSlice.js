import { createSlice } from "@reduxjs/toolkit";
import { OFFSET_LIVE_CHAT_COUNT } from "./constant";

const chatSlice = createSlice({
    name:'chat',
    initialState: {
        messages: []
    },
    reducers:{
        addMessage: (state, action) => {
            // console.log(action.payload);
            
            state.messages.splice(OFFSET_LIVE_CHAT_COUNT , 1);
            state.messages.unshift(action.payload); // to push from front
        }
    }
});

export const {addMessage} = chatSlice.actions;

export default chatSlice.reducer;