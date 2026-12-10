import React, { useEffect } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Button, Spinner, Alert, Card } from 'react-bootstrap';
import { loadStoryWithComments, clearCurrentStory } from '../store/itemSlice';
import { formatUnixTime } from '../utils/formatDate';
import CommentItem from '../components/CommentItem';

const NewsPage = () => {
  const { id } = useParams();
  const history = useHistory();
  const dispatch = useDispatch();
  const { story, rootComments, status, error } = useSelector((state) => state.item);

  useEffect(() => {
    dispatch(loadStoryWithComments(id));

    // Автообновление комментариев раз в минуту
    const interval = setInterval(() => {
      dispatch(loadStoryWithComments(id));
    }, 60000);

    return () => {
      clearInterval(interval);
      dispatch(clearCurrentStory());
    };
  }, [dispatch, id]);

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between mb-3">
        <Button variant="outline-secondary" onClick={() => history.push('/')}>
          ← К списку новостей
        </Button>
        <Button
          variant="outline-primary"
          onClick={() => dispatch(loadStoryWithComments(id))}
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Обновление...' : 'Обновить комментарии'}
        </Button>
      </div>

      {status === 'failed' && <Alert variant="danger">Ошибка: {error}</Alert>}

      {status === 'loading' && !story && (
        <div className="text-center my-5">
          <Spinner animation="border" />
        </div>
      )}

      {story && (
        <>
          <Card className="mb-4 shadow-sm">
            <Card.Body>
              <Card.Title as="h2" className="h4">{story.title}</Card.Title>
              <div className="text-muted small my-2">
                Автор: <strong>{story.by}</strong> • Дата: {formatUnixTime(story.time)} • Комментариев: <strong>{story.descendants || 0}</strong>
              </div>
              {story.url && (
                <a href={story.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-dark mt-2">
                  Читать источник ↗
                </a>
              )}
            </Card.Body>
          </Card>

          <h3 className="h5 mb-3">Комментарии ({story.descendants || 0})</h3>

          {rootComments.length === 0 && status !== 'loading' ? (
            <p className="text-muted">Комментариев пока нет.</p>
          ) : (
            rootComments.map((comment) => (
              <CommentItem key={comment.id} comment={comment} />
            ))
          )}
        </>
      )}
    </Container>
  );
};

export default NewsPage;
