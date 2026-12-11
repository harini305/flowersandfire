export const metadata = { title: 'Page not found – Flowers & Fire Yoga' };

export default function NotFound() {
  return (
    <main className="nf">
      <div>
        <img src="/brand/motif-grey.webp" alt="" width="160" height="160" />
        <h1>This page has floated away</h1>
        <p>The page you were looking for isn&apos;t here, but this week&apos;s classes are.</p>
        <div className="btns">
          <a className="btn btn-fill" href="/#schedule">See this week&apos;s classes</a>
          <a className="btn btn-line" href="/">Home</a>
        </div>
      </div>
    </main>
  );
}
