import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/Photo";

export interface PhotoRow {
  slug: string;
  name: string;
  summary: string;
  photo: string;
  alt: string;
  to: string;
}

/** Hairline rows of links, with a photograph beside them that follows the row in hand. */
export function PhotoRows({ rows }: { rows: PhotoRow[] }) {
  const [area, setArea] = useState(0);
  // Browsers never lazy-load a fully covered image, so fetch the stack as it nears. It is not displayed on phones, where this never fires.
  const stack = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        stack.current?.querySelectorAll("img").forEach((img) => (img.loading = "eager"));
      },
      { rootMargin: "1000px 0px" },
    );
    if (stack.current) observer.observe(stack.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid-12 mt-12 md:mt-16">
      {/* The photograph follows whichever row is pointed at or focused. All are stacked in list
          order and open up to the current one: down the list the next slides over, up the list it draws back. */}
      <div ref={stack} data-still className="col-span-5 hidden lg:grid">
        {rows.map((a, i) => (
          <div key={a.slug} aria-hidden={i !== area} data-open={i <= area} className="stack-photo">
            <Photo name={a.photo} alt={a.alt} ratio="4 / 5" sizes="40vw" />
          </div>
        ))}
      </div>
      <ul className="col-span-full lg:col-span-6 lg:col-start-7 lg:self-center">
        {rows.map((a, i) => (
          <li key={a.slug} className="border-t border-line last:border-b">
            <Link
              to={a.to}
              onPointerEnter={() => setArea(i)}
              onFocus={() => setArea(i)}
              data-active={i === area}
              className="area-row group relative grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-6 py-7 md:py-9"
            >
              <span>
                <h3 className="text-[clamp(1.5rem,2.4vw,2.25rem)] leading-tight tracking-[-0.022em]">{a.name}</h3>
                <span className="mt-2 block max-w-md text-muted">{a.summary}</span>
              </span>
              <ArrowRight aria-hidden="true" className="mt-2 h-5 w-5 text-muted" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
