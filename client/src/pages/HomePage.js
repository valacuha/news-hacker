import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Button, Spinner, Alert } from 'react-bootstrap';
import { loadNews } from '../store/newsSlice';
import NewsCard from '../components/NewsCard';

const HomePage = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.news);

  useEffect(() => {
    dispatch(loadNews());

    // Автообновление списка новостей каждую минуту (60 000 мс)
    const interval = setInterval(() => {
      dispatch(loadNews());
    }, 60000);

    return () => clearInterval(interval);
  }, [dispatch]);

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3 mb-0">Hacker News — Свежие новости</h1>
        <Button
          variant="primary"
          onClick={() => dispatch(loadNews())}
          disabled={status === 'loading'}
        >
          {status === 'loading' ? (
            <>
              <Spinner animation="border" size="sm" className="me-2" />
              Обновление...
            </>
          ) : (
            'Обновить список'
          )}
        </Button>
      </div>

      {status === 'failed' && <Alert variant="danger">Ошибка: {error}</Alert>}

      {items.map((story) => (
        <NewsCard key={story.id} story={story} />
      ))}
    </Container>
  );
};

export default HomePage;
