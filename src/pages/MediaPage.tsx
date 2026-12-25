import { useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Search } from "lucide-react";
import { Query } from "@lucasmarkes/hairline/react";
import introPoster from "@/assets/site/hotel-electronics-1200.webp";
import { PageIntro } from "@/components/PageIntro";
import { FilterBar } from "@/components/FilterBar";
import { LineFigure } from "@/components/LineFigure";
import { Clip } from "@/components/Clip";
import { channelOf, featured, posts, readLabel, type Post } from "@/data/posts";

/** Our own articles open on this site; the rest open where they are hosted. */
function PostLink({ post, className, children }: { post: Post; className?: string; children: ReactNode }) {
  return post.externalLink ? (
    <a href={post.externalLink} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
  ) : (
    <Link to={`/media/${post.slug}`} className={className}>{children}</Link>
  );
}

export default function MediaPage() {
  const [channel, setChannel] = useState("All");
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const filtering = query !== "" || channel !== "All";

  const channels = useMemo(() => {
    const counts = new Map<string, number>();
    posts.forEach((p) => counts.set(channelOf(p), (counts.get(channelOf(p)) ?? 0) + 1));
    return [{ value: "All", label: "All", count: posts.length }, ...[...counts].sort((a, b) => b[1] - a[1]).map(([c, count]) => ({ value: c, label: c, count }))];
  }, []);

  const results = useMemo(
    () =>
      posts.filter((p) => {
        // The lead article already sits above the unfiltered list.
        if (!filtering && p === featured) return false;
        if (channel !== "All" && channelOf(p) !== channel) return false;
        if (!query) return true;
        return [p.title, p.excerpt, p.category, p.date, p.author, p.content?.join(" "), p.markdown].join(" ").toLowerCase().includes(query);
      }),
    [channel, query, filtering],
  );

  return (
    <>
      <PageIntro title="Notes from the workshop.">
        <p>What we built, what broke, and what we learned along the way, written by the people who were there.</p>
      </PageIntro>

      <section aria-label="Lead article" className="wrap">
        <PostLink post={featured} className="group grid-12 items-end gap-y-6">
          <img src={featured.image} alt="" fetchPriority="high" className="col-span-full aspect-[16/9] w-full bg-plate object-cover lg:col-span-7" />
          <div className="col-span-full lg:col-span-5">
            <h2 className="text-heading transition-colors duration-200 group-hover:text-accent">{featured.title}</h2>
            <p className="mt-5 max-w-xl text-muted">{featured.excerpt}</p>
            <p className="mt-5">{featured.author}</p>
            <p className="data mt-1 text-muted">{featured.date}, {readLabel(featured)}</p>
          </div>
        </PostLink>
      </section>

      <section aria-labelledby="articles" className="wrap section">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <h2 id="articles" className="text-heading">Articles</h2>
          <label className="relative w-full sm:w-72">
            <span className="sr-only">Search articles</span>
            <Search aria-hidden="true" className="pointer-events-none absolute right-0 top-3.5 h-4 w-4 text-muted" />
            <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search articles" className="field pr-8 !text-body" />
          </label>
        </div>
        <FilterBar label="Filter by subsystem" options={channels} value={channel} onChange={setChannel} />
        <p aria-live="polite" className="sr-only">{results.length} articles shown</p>

        {results.length ? (
          <ul>
            {results.map((p) => (
              <li key={p.slug} className="border-b border-line">
                <PostLink post={p} className="group grid-12 gap-y-4 py-8 md:py-10">
                  <img src={p.image} alt="" loading="lazy" decoding="async" className="col-span-2 aspect-[4/3] w-full bg-plate object-cover md:col-span-3 lg:col-span-2" />
                  <div className="col-span-full md:col-span-9 lg:col-span-6 lg:col-start-4">
                    <h3 className="text-sub transition-colors duration-200 group-hover:text-accent">
                      {p.title}
                      {p.externalLink && <ArrowUpRight aria-label="(opens in a new tab)" className="ml-1.5 inline h-4 w-4 align-baseline text-muted" />}
                    </h3>
                    <p className="mt-3 line-clamp-3 max-w-2xl text-muted">{p.excerpt}</p>
                  </div>
                  <div className="col-span-full md:col-span-9 md:col-start-4 lg:col-span-3 lg:col-start-10">
                    <p>{p.author}</p>
                    <p className="data mt-1 text-muted">{p.date}</p>
                    <p className="data text-muted">{readLabel(p)}</p>
                  </div>
                </PostLink>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center py-16 text-center">
            <LineFigure figure={Query} label="A question mark that turns toward the pointer" className="max-w-[13rem]" />
            <p className="mt-6 text-sub font-medium">No articles match that search.</p>
            <button type="button" onClick={() => { setSearch(""); setChannel("All"); }} className="link mt-2">Show all articles</button>
          </div>
        )}
      </section>

      <section aria-labelledby="film" className="bg-plate">
        <div className="wrap section grid-12 items-end gap-y-8">
          <div className="col-span-full lg:col-span-8">
            <Clip title="Team AUV MIT-B Introduction Video, RoboSub 2026" youtube="er7BXNt_4Kw" poster={introPoster} />
          </div>
          <div className="col-span-full lg:col-span-4">
            <h2 id="film" className="text-heading">Meet the team on film</h2>
            <p className="mt-5 text-muted">
              Our introduction video for RoboSub 2026, the first time a team has represented MIT Bengaluru there. Deuterium is the work of all 23 members over a year and a half.
            </p>
            <a href="https://www.youtube.com/@TeamAUVMIT-B" target="_blank" rel="noopener noreferrer" className="link mt-5">
              Our YouTube channel <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
