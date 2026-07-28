import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950/95 px-4 py-10 text-slate-300 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-sky-300">Contact</p>
          <h3 className="mt-4 text-2xl font-semibold text-white">Bright Future Academy</h3>
          <p className="mt-4 text-slate-400">123 Learning Avenue, Nairobi, Kenya</p>
          <p className="mt-3 text-slate-400">info@brightfutureacademy.org</p>
          <p className="mt-2 text-slate-400">+254 701271874</p>
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-sky-300">Hours</p>
          <p className="mt-4 text-slate-400">Monday – Friday: 7:30 AM – 4:00 PM</p>
          <p className="mt-2 text-slate-400">Saturday: 9:00 AM – 1:00 PM</p>
          <p className="mt-2 text-slate-400">Sunday: Closed</p>
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-sky-300">Quick links</p>
          <nav className="mt-4 flex flex-col gap-3 text-slate-400" aria-label="Footer navigation">
            <Link to="/about" className="transition hover:text-white">About</Link>
            <Link to="/programs" className="transition hover:text-white">Programs</Link>
            <Link to="/admissions" className="transition hover:text-white">Admissions</Link>
            <Link to="/contact" className="transition hover:text-white">Contact</Link>
          </nav>
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-sky-300">Stay connected</p>
          <div className="mt-4 flex flex-col gap-3 text-slate-400">
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="transition hover:text-white">
              Instagram
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" className="transition hover:text-white">
              Facebook
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="transition hover:text-white">
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
        © 2026 Bright Future Academy — Dedicated to learning, growth, and community.
      </div>
    </footer>
  )
}

export default Footer
