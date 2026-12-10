import { Link, Navigate, useParams } from 'react-router-dom';
import type { Lang } from '../blog/config';
import { STRINGS } from '../blog/i18n';
import { blogIndexPath, getPage, rssPath, totalPages } from '../blog/posts';
import { indexHead } from '../blog/seo';
import { useSeo } from '../hooks/useSeo';
import PostCard from '../components/blog/PostCard';
import '../styles/blog.css';

const BlogIndexPage = ({ lang }: { lang: Lang }) => {
  const params = useParams();
  const t = STRINGS[lang];
  const pages = totalPages(lang);
  const page = params.page ? Number(params.page) : 1;
  const valid = Number.isInteger(page) && page >= 1 && page <= pages;

  useSeo(valid ? indexHead(lang, page) : undefined);

  if (!valid) return <Navigate to={blogIndexPath(lang)} replace />;

  const posts = getPage(lang, page);

  return (
    <main className="blog" lang={lang}>
      <header className="blog-header">
        <h1 className="blog-title">{t.heading}</h1>
        <p className="blog-intro">{t.intro}</p>
        <a className="blog-rss" href={rssPath(lang)}>
          {t.rss}
        </a>
      </header>

      {posts.length === 0 ? (
        <p className="blog-empty">{t.empty}</p>
      ) : (
        <div className="post-list">
          {posts.map((post) => (
            <PostCard key={post.sourcePath} post={post} />
          ))}
        </div>
      )}

      {pages > 1 && (
        <nav className="blog-pagination" aria-label={t.pagination}>
          {page > 1 ? (
            <Link rel="prev" to={blogIndexPath(lang, page - 1)}>
              ← {t.previous}
            </Link>
          ) : (
            <span />
          )}
          <span className="blog-pagination__status">
            {t.pageOf(page, pages)}
          </span>
          {page < pages ? (
            <Link rel="next" to={blogIndexPath(lang, page + 1)}>
              {t.next} →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </main>
  );
};

export default BlogIndexPage;
