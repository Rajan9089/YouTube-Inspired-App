import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
  name: "search",
  initialState: {},
  reducers: {
    cacheResults: (state, action) => {
      // state = {...state , ...action.payload}; //! not working
      state = Object.assign(state, action.payload);
    },
  },
});

export const { cacheResults } = searchSlice.actions;

export default searchSlice.reducer;

/*
In Redux Toolkit reducers, you should do ONE of these, not both:
✅ Option 1: Mutate (recommended)
cacheResults: (state, action) => {
  Object.assign(state, action.payload);
}

✅ Option 2: Return a new object
cacheResults: (state, action) => {
  return {
    ...state,
    ...action.payload
  };
}


🏆 Best Practice (Industry Standard)

👉 Pick ONE style and stick to it

🔥 Cleanest & most common
cacheResults: (state, action) => {
  Object.assign(state, action.payload);
}

🔥 OR (pure Redux style)
cacheResults: (state, action) => ({
  ...state,
  ...action.payload
})
 */
