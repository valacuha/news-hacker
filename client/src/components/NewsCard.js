import React from 'react';
import { Card, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { formatUnixTime } from '../utils/formatDate';

const NewsCard = ({ story }) => {
  return (
    <Card className="mb-3 shadow-sm">
      <Card.Body>
        <Card.Title>
          <Link to={`/news/${story.id}`} className="text-decoration-none text-dark">
            {story.title}
          </Link>
        </Card.Title>
        <Card.Subtitle className="text-muted small d-flex flex-wrap gap-3 mt-2">
          <span>
            Рейтинг: <Badge bg="warning" text="dark">{story.score}</Badge>
          </span>
          <span>Автор: <strong>{story.by}</strong></span>
          <span>Дата: {formatUnixTime(story.time)}</span>
        </Card.Subtitle>
      </Card.Body>
    </Card>
  );
};

export default NewsCard;
