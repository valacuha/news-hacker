import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NewsCard from './components/NewsCard';
import { formatUnixTime } from './utils/formatDate';
import newsReducer, { loadNews } from './store/newsSlice';

describe('formatUnixTime utility', () => {
  test('карэктна фармуе дату з Unix timestamp', () => {
    const formatted = formatUnixTime(1700000000);
    expect(formatted).toBeTruthy();
    expect(typeof formatted).toBe('string');
  });

  test('вяртае пусты радок, калі час не перададзены', () => {
    expect(formatUnixTime(null)).toBe('');
  });
});

describe('NewsCard component', () => {
  const mockStory = {
    id: 12345,
    title: 'Test Hacker News Story',
    score: 99,
    by: 'testuser',
    time: 1700000000,
  };

  test('адлюстроўвае загаловак, рэйтынг і аўтара навіны', () => {
    render(
      <MemoryRouter>
        <NewsCard story={mockStory} />
      </MemoryRouter>
    );

    expect(screen.getByText('Test Hacker News Story')).toBeInTheDocument();
    expect(screen.getByText('99')).toBeInTheDocument();
    expect(screen.getByText('testuser')).toBeInTheDocument();
  });
});

describe('newsSlice reducer', () => {
  test('вяртае пачатковы стан', () => {
    expect(newsReducer(undefined, { type: 'unknown' })).toEqual({
      items: [],
      status: 'idle',
      error: null,
    });
  });

  test('захоўвае навіны пры паспяховым loadNews.fulfilled', () => {
    const mockNews = [{ id: 1, title: 'Story 1' }];
    const state = newsReducer(undefined, loadNews.fulfilled(mockNews));
    expect(state.status).toBe('succeeded');
    expect(state.items).toEqual(mockNews);
  });
});
