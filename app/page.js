export default function Home() {
  return (
    <main className="wrap">
      <div className="card">
        <p className="eyebrow">Outbound Engine</p>
        <h1>Phase 0 is live.</h1>
        <p className="lede">
          The shell is deployed and serving traffic. Nothing sends yet — this is
          the foundation the rest of the build sits on.
        </p>
        <ul className="checklist">
          <li>App builds and serves a page</li>
          <li>
            Health check responds at <code>/api/health</code>
          </li>
        </ul>
        <p className="next">Next up: the product knowledge base.</p>
      </div>
    </main>
  );
}
