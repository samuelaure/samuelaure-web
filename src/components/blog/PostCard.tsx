import { Link } from 'react-router-dom';
import type { Post } from '../../blog/posts';
import { postPath } from '../../blog/posts';
import { STRINGS, formatDate } from '../../blog/i18n';

const PostCard = ({ post }: { post: Post }) => {
  const t = STRINGS[post.lang];
  return (
    <article className="post-card">
      <p className="post-eyebrow">
        {post.series}
        {post.edition !== undefined && <> · {t.edition(post.edition)}</>}
        {post.draft && <span className="post-badge">{t.draft}</span>}
      </p>
      <h2 className="post-card__title">
        <Link to={postPath(post)}>{post.title}</Link>
      </h2>
      <p className="post-meta">
        <time dateTime={post.date}>{formatDate(post.date, post.lang)}</time>
        <span aria-hidden="true"> · </span>
        {t.readingTime(post.readingTime)}
      </p>
      <p className="post-card__excerpt">{post.description}</p>
    </article>
  );
};

export default PostCard;
