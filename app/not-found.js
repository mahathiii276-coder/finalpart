import Link from "next/link";

export default function NotFound() {
  return (
    <main className="message-page">
      <Link className="wordmark" href="/">supperclub<span>.</span></Link>
      <span className="message-icon" aria-hidden="true">✳</span>
      <p className="eyebrow">A little detour</p>
      <h1>That recipe<br />isn’t on the menu.</h1>
      <p>It may have wandered off. There are plenty more good things back at the recipe box.</p>
      <Link className="button button-dark" href="/">Back to the recipe box <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
