export const metadata = {
  title: "Offline",
};

export default function OfflinePage() {
  return (
    <main className="offline-page">
      <section className="offline-card">
        <span className="offline-chip" aria-hidden="true">85</span>
        <p className="offline-kicker">CONNECTION PAUSED</p>
        <h1>You’re offline.</h1>
        <p>
          Previously visited timing diagrams and pages are still available. Reconnect to load
          anything that has not been cached yet.
        </p>
        <a href="/">Try again</a>
      </section>
    </main>
  );
}
