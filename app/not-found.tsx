export default function NotFound() {
  return (
    <main className="ink-texture flex min-h-screen flex-col items-center justify-center px-6 text-center text-paper">
      <p className="font-script text-6xl text-gold-light">Oops</p>
      <h1 className="mt-4 font-display text-4xl">This page has not been written yet</h1>
      <a href="/" className="mt-8 rounded-full border border-gold/50 px-7 py-3 text-gold-light hover:bg-gold hover:text-ink">
        Back to home
      </a>
    </main>
  );
}
