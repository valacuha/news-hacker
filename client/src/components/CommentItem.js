import React, { useState } from 'react';
import { Button, Spinner } from 'react-bootstrap';
import { fetchItemsByIds } from '../api/hnApi';
import { formatUnixTime } from '../utils/formatDate';

const CommentItem = ({ comment }) => {
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const hasKids = comment.kids && comment.kids.length > 0;

  const handleToggleReplies = async () => {
    if (expanded) {
      setExpanded(false);
      return;
    }

    // Если ответы еще не загружены — подгружаем их по клику
    if (children.length === 0 && hasKids) {
      setLoading(true);
      const loadedKids = await fetchItemsByIds(comment.kids);
      setChildren(loadedKids);
      setLoading(false);
    }
    setExpanded(true);
  };

  return (
    <div className="border-start border-2 ps-3 my-3">
      <div className="small text-muted mb-1">
        <strong>{comment.by}</strong> • {formatUnixTime(comment.time)}
      </div>

      {/* В API HN текст комментариев приходит в виде HTML */}
      <div
        className="mb-2 text-break"
        dangerouslySetInnerHTML={{ __html: comment.text || '' }}
      />

      {hasKids && (
        <Button
          variant="link"
          size="sm"
          className="p-0 text-decoration-none"
          onClick={handleToggleReplies}
          disabled={loading}
        >
          {loading ? (
            <Spinner animation="border" size="sm" />
          ) : expanded ? (
            'Скрыть ответы'
          ) : (
            `Показать ответы (${comment.kids.length})`
          )}
        </Button>
      )}

      {expanded && children.length > 0 && (
        <div className="mt-2">
          {children.map((child) => (
            <CommentItem key={child.id} comment={child} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CommentItem;
