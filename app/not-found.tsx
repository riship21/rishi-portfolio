import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <span className="section-eyebrow">404 / PAGE NOT FOUND</span>
      <h1>This page was not found.</h1>
      <p>The project may have moved, or the link might be incorrect.</p>
      <Link className="button button-primary" href="/">Back to portfolio ↗</Link>
    </main>
  );
}
