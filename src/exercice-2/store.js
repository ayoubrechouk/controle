import { configureStore } from '@reduxjs/toolkit';
import formationReducer from './formationSlice.js';

export const store = configureStore({
  reducer: {
    formations: formationReducer,
  },
});
