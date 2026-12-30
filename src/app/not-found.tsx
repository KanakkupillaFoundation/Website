import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="page-section recovery-page">
      <div className="stack">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p className="muted recovery-copy">This page is not available. Return to the product overview.</p>
        <Link className="action-link recovery-action" href="/">
          Return home
        </Link>
      </div>
    </main>
  );
}
