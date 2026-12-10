import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchLatestNews } from '../api/hnApi';

export const loadNews = createAsyncThunk('news/loadNews', async () => {
  return await fetchLatestNews();
});

const newsSlice = createSlice({
  name: 'news',
  initialState: {
    items: [],
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadNews.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadNews.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(loadNews.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default newsSlice.reducer;
