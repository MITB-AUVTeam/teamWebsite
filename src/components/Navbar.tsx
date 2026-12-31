import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { Photo } from "@/components/Photo";
import { disciplines, vehicles } from "@/data/vehicles";
import mark from "@/assets/site/mark.webp";

const LINKS = [
  { label: "About", to: "/about" },
  { label: "Vehicles", to: "/vehicles" },
  { label: "Team", to: "/team" },
  { label: "Gallery", to: "/gallery" },
  { label: "Media", to: "/media" },
  { label: "Sponsors", to: "/sponsors" },
];

/** The team's mark: inked for paper, or white for the menu. */
function Mark({ light }: { light?: boolean }) {
  return <img src={mark} alt="" width={320} height={124} className={cn("h-6 w-auto", !light && "invert")} />;
}

/** The Vehicles link with a sheet of the vehicles under it. Opens on hover, or with its own button. */
function VehiclesMenu({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const item = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (item.current?.contains(document.activeElement)) button.current?.focus();
      setOpen(false);
    };
    const onPress = (e: PointerEvent) => !item.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPress);
    };
  }, [open]);

  return (
    <li
      ref={item}
      className="flex h-[var(--nav)] items-center"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      {children}
      <button
        ref={button}
        type="button"
        aria-label="Choose a vehicle"
        aria-expanded={open}
        aria-controls="vehicles-sheet"
        // With a mouse the sheet is already open by the time of a click; keep it so.
        onClick={(e) => setOpen(e.detail > 0 && window.matchMedia("(hover: hover)").matches ? true : !open)}
        className="-mr-2 flex h-11 w-6 items-center justify-center text-muted hover:text-ink"
      >
        <ChevronDown aria-hidden="true" className={cn("h-3.5 w-3.5 transition-transform duration-300", open && "rotate-180")} />
      </button>
      <div id="vehicles-sheet" data-open={open || undefined} className="sheet absolute inset-x-0 top-full border-b border-line bg-paper">
        <ul className="wrap grid grid-cols-[1fr_1fr_auto] gap-x-[clamp(1.5rem,4vw,4rem)] py-8">
          {vehicles.map((v) => (
            <li key={v.slug}>
              <Link to={`/vehicles/${v.slug}`} onClick={() => setOpen(false)} className="group grid grid-cols-[11rem_1fr] items-center gap-6">
                <Photo name={v.photo} alt="" ratio="4 / 3" sizes="11rem" />
                <span>
                  <span className="block text-sub font-medium group-hover:text-accent">{v.name}</span>
                  <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">{v.tagline}</span>
                </span>
              </Link>
              {v.slug === "deuterium" && (
                <ul aria-label="Inside Deuterium" className="mt-4 flex gap-6 text-[0.9375rem]">
                  {disciplines.map((d) => (
                    <li key={d.slug}>
                      <Link to={`/vehicles/deuterium/${d.slug}`} onClick={() => setOpen(false)} className="draw block py-1">{d.name}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
          <li className="flex flex-col items-start justify-center gap-3 text-[0.9375rem]">
            <Link to="/vehicles" onClick={() => setOpen(false)} className="draw py-1">Compare the two</Link>
            <Link to="/vehicles/deuterium#tdr" onClick={() => setOpen(false)} className="draw py-1">Design report</Link>
          </li>
        </ul>
      </div>
    </li>
  );
}

export function Navbar() {
  const { pathname } = useLocation();
  const menu = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => menu.current?.close(), [pathname]);

  // A menu left open while the window grows to desktop would trap the page behind it.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 64rem)");
    const close = () => wide.matches && menu.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  const openMenu = () => {
    menu.current?.showModal();
    setOpen(true);
    document.documentElement.style.overflow = "hidden";
  };
  const onClose = () => {
    setOpen(false);
    document.documentElement.style.overflow = "";
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b bg-paper transition-colors duration-300",
        scrolled ? "border-line" : "border-transparent",
      )}
    >
      <nav aria-label="Main" className="wrap flex h-[var(--nav)] items-center justify-between">
        <Link to="/" aria-label="AUV-MITB home" className="flex min-h-11 items-center">
          <Mark />
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => {
            const link = (
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  cn(
                    "draw block py-1.5 text-[0.9375rem]",
                    isActive ? "text-ink" : "text-muted hover:text-ink",
                  )
                }
              >
                {l.label}
              </NavLink>
            );
            return l.to === "/vehicles" ? <VehiclesMenu key={l.to}>{link}</VehiclesMenu> : <li key={l.to}>{link}</li>;
          })}
        </ul>

        <Link to="/contact" className="button hidden min-h-10 py-2 lg:inline-flex">
          Contact
        </Link>
        <button type="button" onClick={openMenu} aria-expanded={open} aria-haspopup="dialog" className="-mr-3 min-h-11 px-3 font-medium lg:hidden">
          Menu
        </button>
      </nav>

      {/* A native dialog: focus stays inside, Escape closes it and focus returns to the button. */}
      <dialog ref={menu} onClose={onClose} aria-label="Menu" className="menu on-dark m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent text-paper lg:hidden">
        {/* The same five steps as the opening curtain, falling this time */}
        {[0, 1, 2, 3, 4].map((i) => (
          <i key={i} className="menu-step" style={{ "--i": i } as CSSProperties} />
        ))}
        <div className="wrap relative flex h-full flex-col overflow-y-auto pb-8">
          <div className="flex h-[var(--nav)] shrink-0 items-center justify-between">
            <Mark light />
            <button type="button" onClick={() => menu.current?.close()} className="-mr-3 min-h-11 px-3 font-medium">
              Close
            </button>
          </div>
          <ul className="mt-6">
            {[...LINKS, { label: "Contact", to: "/contact" }].map((l, i) => (
              <li key={l.to} className="menu-row border-t border-deep-line last:border-b" style={{ "--i": i } as CSSProperties}>
                <NavLink
                  to={l.to}
                  onClick={() => menu.current?.close()}
                  className={({ isActive }) => cn("block py-3.5 text-[1.75rem] font-medium leading-tight tracking-[-0.02em]", isActive && "underline decoration-1 underline-offset-8")}
                >
                  {l.label}
                </NavLink>
                {l.to === "/vehicles" && (
                  <div className="-mt-1.5 flex gap-6 pb-2.5 text-deep-muted">
                    {vehicles.map((v) => (
                      <Link key={v.slug} to={`/vehicles/${v.slug}`} onClick={() => menu.current?.close()} className="flex min-h-11 items-center underline decoration-1 underline-offset-4">
                        {v.name}
                      </Link>
                    ))}
                  </div>
                )}
                {l.to === "/vehicles" && (
                  <div className="-mt-2.5 flex gap-6 pb-2.5 text-deep-muted">
                    {disciplines.map((d) => (
                      <Link key={d.slug} to={`/vehicles/deuterium/${d.slug}`} onClick={() => menu.current?.close()} className="flex min-h-11 items-center underline decoration-1 underline-offset-4">
                        {d.name}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
          <a href="mailto:auv.mitblr@manipal.edu" className="menu-row mt-auto pt-6 text-deep-muted" style={{ "--i": 7 } as CSSProperties}>
            auv.mitblr@manipal.edu
          </a>
        </div>
      </dialog>
    </header>
  );
}
