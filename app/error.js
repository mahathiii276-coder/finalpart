"use client";

export default function Error({ reset }) {
  return (
    <main className="message-page">
      <span className="wordmark">supperclub<span>.</span></span>
      <span className="message-icon" aria-hidden="true">✳</span>
      <p className="eyebrow">A small kitchen mishap</p>
      <h1>Well, that<br />didn’t go to plan.</h1>
      <p>Something went wrong while getting things ready. Give it another try.</p>
      <button className="button button-dark" onClick={() => reset()} type="button">
        Try again <span aria-hidden="true">↻</span>
      </button>
    </main>
  );
}
