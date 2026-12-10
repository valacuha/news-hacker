import { configureStore } from '@reduxjs/toolkit';
import newsReducer from './newsSlice';
import itemReducer from './itemSlice';

export const store = configureStore({
  reducer: {
    news: newsReducer,
    item: itemReducer,
  },
});
