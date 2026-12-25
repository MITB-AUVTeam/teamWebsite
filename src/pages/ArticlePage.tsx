import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Markdown } from "@/components/Markdown";
import { posts, readLabel } from "@/data/posts";
import { NOT_FOUND } from "@/lib/routes";
import { usePageMeta } from "@/lib/use-page-meta";
import NotFound from "@/pages/NotFound";

/** Older posts store paragraphs as an array; short unpunctuated lines read as subheadings. */
function Paragraphs({ paragraphs }: { paragraphs: string[] }) {
  return paragraphs.map((text, i) => {
    if (/^[●-]/.test(text)) return <ul key={i}><li>{text.replace(/^[●-]\s*/, "")}</li></ul>;
    const heading = (text.length < 85 && !/[.:!]$/.test(text)) || /^[123]\. /.test(text);
    return heading ? <h2 key={i}>{text}</h2> : <p key={i}>{text}</p>;
  });
}

export default function ArticlePage() {
  const { slug } = useParams();
  const own = posts.filter((p) => !p.externalLink);
  const index = own.findIndex((p) => p.slug === slug);
  const post = own[index];
  usePageMeta(post ? { title: `${post.title} | AUV-MITB`, description: post.excerpt } : NOT_FOUND);
  if (!post) return <NotFound />;
  const next = own[(index + 1) % own.length];

  return (
    <article className="wrap pb-[var(--section)] pt-[calc(var(--nav)+clamp(2rem,5vw,4rem))]">
      <Link to="/media" className="link">
        <ArrowLeft aria-hidden="true" className="h-4 w-4" /> All articles
      </Link>
      <header className="mt-10 max-w-[56rem] md:mt-16">
        <h1 className="text-[clamp(2.125rem,4.4vw,4rem)] leading-[1.04] tracking-[-0.03em]">{post.title}</h1>
        <p className="mt-8">{post.author}</p>
        <p className="data mt-1 text-muted">{post.date}, {readLabel(post)}</p>
      </header>

      <div className="grid-12 mt-12 gap-y-10 border-t border-line pt-12 md:mt-16 md:pt-16">
        <aside className="col-span-full lg:col-span-4">
          <img src={post.image} alt="" className="aspect-[4/3] w-full bg-plate object-cover" />
          <p className="mt-5 max-w-sm text-muted">{post.excerpt}</p>
        </aside>
        <div className="prose col-span-full lg:col-span-7 lg:col-start-6">
          {post.markdown ? <Markdown text={post.markdown} /> : <Paragraphs paragraphs={post.content ?? []} />}
        </div>
      </div>

      <Link to={`/media/${next.slug}`} className="group mt-[var(--section)] block border-t border-line pt-8">
        <span className="text-muted">Next article</span>
        <span className="mt-2 block max-w-[24ch] text-heading font-medium transition-colors duration-200 group-hover:text-accent">{next.title}</span>
      </Link>
    </article>
  );
}
