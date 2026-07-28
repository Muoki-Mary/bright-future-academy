import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FiMenu, FiX } from 'react-icons/fi'
import logo from '../../assets/logo.png'

function Navbar({ links }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="relative z-50 mx-auto flex w-full max-w-7xl items-center justify-between gap-4 bg-white/85 px-4 py-4 shadow-[0_24px_60px_rgba(15,42,73,0.08)] backdrop-blur-xl transition-all sm:px-6 lg:px-8">
      <Link className="inline-flex items-center gap-3 rounded-full px-3 py-2 text-slate-950 transition hover:bg-slate-100" to="/">
        <img src={logo} alt="Bright Future Academy logo" className="h-12 w-12 rounded-full bg-white p-2 shadow" />
        <span className="hidden flex-col text-left sm:flex">
          <strong className="block text-sm font-semibold">Bright Future</strong>
          <small className="block text-xs text-slate-500">Academy</small>
        </span>
      </Link>

      <nav className="hidden items-center gap-3 md:flex">
        {links.map((link) => (
          <NavLink
            key={link.label}
            to={link.to}
            className={({ isActive }) =>
              `rounded-full px-5 py-3 text-sm font-semibold transition ${
                isActive ? 'bg-slate-100 text-slate-950' : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <Link
          to="/contact"
          className="hidden rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-sky-700 md:inline-flex"
        >
          Enroll Now
        </Link>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50 md:hidden"
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>

      {isMenuOpen ? (
        <div className="absolute left-4 right-4 top-full mt-3 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-xl md:hidden">
          <nav aria-label="Mobile navigation">
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.label}>
                  <NavLink
                    to={link.to}
                    className="block rounded-3xl px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
  )
}

export default Navbar
