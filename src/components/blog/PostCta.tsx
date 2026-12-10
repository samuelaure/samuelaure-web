import type { PostCta as PostCtaData } from '../../blog/types';

const PostCta = ({ cta }: { cta: PostCtaData }) => {
  const external = /^https?:\/\//.test(cta.url);
  return (
    <aside className="post-cta" aria-label={cta.label}>
      <p className="post-cta__text">{cta.text}</p>
      <a
        className="post-cta__button"
        href={cta.url}
        {...(external ? { target: '_blank', rel: 'noopener' } : {})}
      >
        {cta.label}
      </a>
    </aside>
  );
};

export default PostCta;
