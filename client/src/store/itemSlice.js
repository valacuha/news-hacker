import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchItemById, fetchItemsByIds } from '../api/hnApi';

// Загружаем саму новость + сразу её корневые комментарии
export const loadStoryWithComments = createAsyncThunk(
  'item/loadStoryWithComments',
  async (storyId) => {
    const story = await fetchItemById(storyId);
    const rootComments = story?.kids ? await fetchItemsByIds(story.kids) : [];
    return { story, rootComments };
  }
);

const itemSlice = createSlice({
  name: 'item',
  initialState: {
    story: null,
    rootComments: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    clearCurrentStory: (state) => {
      state.story = null;
      state.rootComments = [];
      state.status = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadStoryWithComments.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadStoryWithComments.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.story = action.payload.story;
        state.rootComments = action.payload.rootComments;
      })
      .addCase(loadStoryWithComments.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { clearCurrentStory } = itemSlice.actions;
export default itemSlice.reducer;
