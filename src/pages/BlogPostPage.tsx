import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { Lang } from '../blog/config';
import { AUTHOR } from '../blog/config';
import { STRINGS, formatDate } from '../blog/i18n';
import {
  blogIndexPath,
  findPost,
  getCachedBody,
  loadPostBody,
  type Post,
} from '../blog/posts';
import { postHead } from '../blog/seo';
import { useSeo } from '../hooks/useSeo';
import PostCta from '../components/blog/PostCta';
import '../styles/blog.css';

const Article = ({ post }: { post: Post }) => {
  const t = STRINGS[post.lang];
  // Al hidratar, el cuerpo ya está precargado (main.tsx); al navegar dentro
  // de la web se descarga su chunk aquí.
  const [html, setHtml] = useState(() => getCachedBody(post));

  useEffect(() => {
    if (html !== undefined) return;
    let active = true;
    loadPostBody(post).then((body) => {
      if (active) setHtml(body);
    });
    return () => {
      active = false;
    };
  }, [post, html]);

  useSeo(postHead(post));

  return (
    <main className="blog" lang={post.lang}>
      <article className="post">
        <Link className="post-back" to={blogIndexPath(post.lang)}>
          ← {t.backToBlog}
        </Link>

        <header className="post-header">
          <p className="post-eyebrow">
            {post.series}
            {post.edition !== undefined && <> · {t.edition(post.edition)}</>}
            {post.draft && <span className="post-badge">{t.draft}</span>}
          </p>
          <h1 className="post-title">{post.title}</h1>
          <p className="post-lead">{post.description}</p>
          <p className="post-meta">
            <span>{AUTHOR.name}</span>
            <span aria-hidden="true"> · </span>
            <time dateTime={post.date}>{formatDate(post.date, post.lang)}</time>
            <span aria-hidden="true"> · </span>
            <span>{t.readingTime(post.readingTime)}</span>
            {post.nRespuestas !== undefined && (
              <>
                <span aria-hidden="true"> · </span>
                <span>{t.survey(post.nRespuestas)}</span>
              </>
            )}
          </p>
          {post.updated && post.updated !== post.date && (
            <p className="post-meta">
              <time dateTime={post.updated}>
                {t.updated(formatDate(post.updated, post.lang))}
              </time>
            </p>
          )}
        </header>

        {post.cover && (
          <img
            className="post-cover"
            src={post.cover}
            alt={post.coverAlt ?? ''}
            width={1200}
            height={630}
          />
        )}

        <div
          className={`post-body${html === undefined ? ' post-body--loading' : ''}`}
          dangerouslySetInnerHTML={{ __html: html ?? '' }}
        />

        {post.tags.length > 0 && (
          <ul className="post-tags">
            {post.tags.map((tag) => (
              <li key={tag}>#{tag}</li>
            ))}
          </ul>
        )}

        {post.cta && <PostCta cta={post.cta} />}
      </article>
    </main>
  );
};

const BlogPostPage = ({ lang }: { lang: Lang }) => {
  const { slug } = useParams();
  const post = findPost(lang, slug);
  const t = STRINGS[lang];

  if (!post) {
    return (
      <main className="blog" lang={lang}>
        <div className="blog-header">
          <h1 className="blog-title">{t.notFoundTitle}</h1>
          <p className="blog-intro">{t.notFoundText}</p>
          <Link className="post-back" to={blogIndexPath(lang)}>
            ← {t.backToBlog}
          </Link>
        </div>
      </main>
    );
  }

  // key: al pasar de un artículo a otro se reinicia el estado del cuerpo.
  return <Article key={post.sourcePath} post={post} />;
};

export default BlogPostPage;
