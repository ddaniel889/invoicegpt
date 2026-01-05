import { syncNews } from '../actions/news';
import { createSlice } from '@reduxjs/toolkit';

const newsSlice = createSlice({
    name: 'news',
    initialState: {
        news: []
    },
    reducers: {
        setNewsGlobal: (state, action) => {
            state.news = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(syncNews.fulfilled, (state, action) => {
            state.news = action.payload;
        });
    }
});

export const { setNewsGlobal } = newsSlice.actions;

export default newsSlice.reducer;
