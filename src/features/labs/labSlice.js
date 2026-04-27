import { createSlice } from "@reduxjs/toolkit";

const labSlice = createSlice({
  name: "labs",
  initialState: { labs: [] },
  reducers: {
    addLab: (state, action) => { state.labs.push(action.payload); },
    updateLab: (state, action) => {
      const i = state.labs.findIndex(l => l.id === action.payload.id);
      if (i !== -1) state.labs[i] = action.payload;
    },
    deleteLab: (state, action) => {
      state.labs = state.labs.filter(l => l.id !== action.payload);
    }
  }
});

export const { addLab, updateLab, deleteLab } = labSlice.actions;
export default labSlice.reducer;
