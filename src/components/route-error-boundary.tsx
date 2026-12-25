import { Component, type ReactNode } from "react";

interface State {
  error: Error | null;
}

/**
 * Keeps one broken page from blanking the whole site: a crash while rendering
 * shows a message with a way out instead of an empty screen. On the dev server
 * it also prints the error, so the cause is visible right on the page.
 */
export class RouteErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error) {
    console.error("Page failed to render:", error);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <section role="alert" className="wrap pb-32 pt-[calc(var(--nav)+6rem)]">
        <h1 className="text-title">This page didn't load.</h1>
        <p className="mt-6 max-w-md text-lead text-muted">Please reload it. If it keeps happening, go back to the home page and try again.</p>
        {import.meta.env.DEV && <pre className="data mt-8 max-w-2xl whitespace-pre-wrap break-words bg-plate p-4 text-danger">{this.state.error.message}</pre>}
        <div className="mt-10 flex flex-wrap gap-3">
          <button type="button" onClick={() => window.location.reload()} className="button">Reload</button>
          <a href="/" className="button button-quiet">Go to the home page</a>
        </div>
      </section>
    );
  }
}
