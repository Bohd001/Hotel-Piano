export default function NotFound() {
  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center">
      <div className="text-center">
        <p className="font-serif text-8xl text-gold-500/20">404</p>
        <h1 className="font-serif text-2xl text-ivory-100 mt-4">Page not found</h1>
        <a
          href="/"
          className="mt-6 inline-flex items-center gap-2 font-sans text-xs tracking-[0.2em] uppercase text-gold-400 hover:text-gold-300 transition-colors"
        >
          ← Back to Home
        </a>
      </div>
    </div>
  )
}
