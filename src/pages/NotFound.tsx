import { Link } from "react-router-dom";
import { Plug } from "@lucasmarkes/hairline/react";
import { LineFigure } from "@/components/LineFigure";

export default function NotFound() {
  return (
    <section className="wrap grid-12 items-center gap-y-12 pb-[var(--section)] pt-[calc(var(--nav)+clamp(3.5rem,8vw,8rem))]">
      <div className="col-span-full lg:col-span-6">
        <h1 className="text-title">Lost at sea.</h1>
        <p className="mt-6 max-w-md text-lead text-muted">There is no page at this address. It may have moved, or never existed.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/" className="button">Go to the home page</Link>
          <Link to="/contact" className="button button-quiet">Report a broken link</Link>
        </div>
      </div>
      {/* The plug reaches for the socket and never quite makes it */}
      <LineFigure figure={Plug} label="A plug that falls short of its socket" className="col-span-full max-w-md lg:col-span-5 lg:col-start-8" />
    </section>
  );
}
