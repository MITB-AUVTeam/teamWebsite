import type { ReactNode } from "react";

/** Opening of every inner page: the title, and one paragraph set against it on the right. */
export function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="wrap grid-12 items-end gap-y-8 pb-14 pt-[calc(var(--nav)+clamp(3.5rem,8vw,8rem))] md:pb-20">
      <h1 className="col-span-full text-title md:col-span-7">{title}</h1>
      <div className="col-span-full max-w-xl text-lead text-muted md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9">{children}</div>
    </header>
  );
}
