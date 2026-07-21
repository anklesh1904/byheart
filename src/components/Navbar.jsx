import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaBars, FaInstagram, FaMoon, FaSun, FaWhatsapp, FaXmark } from 'react-icons/fa6'
import { BUSINESS, NAV_LINKS } from '../constants/siteContent'

function Navbar({ isDark, setIsDark }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-30">
      <nav className="mx-auto mt-3 flex max-w-7xl items-center justify-between rounded-full border border-white/60 bg-white/65 px-5 py-3 shadow-luxury backdrop-blur-xl dark:border-white/15 dark:bg-black/35">
        <Link to="/" className="font-display text-2xl text-primary dark:text-accent">MeMoRizz</Link>

        <ul className="hidden items-center gap-5 md:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <NavLink to={item.to} className={({ isActive }) => `text-sm ${isActive ? 'text-primary dark:text-accent' : 'text-body dark:text-secondary'}`}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <a className="text-primary dark:text-accent" href={BUSINESS.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
          <a className="text-primary dark:text-accent" href={BUSINESS.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
          <button className="text-primary dark:text-accent" onClick={() => setIsDark((prev) => !prev)} aria-label="Toggle theme">{isDark ? <FaSun /> : <FaMoon />}</button>
        </div>

        <button className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">{open ? <FaXmark /> : <FaBars />}</button>
      </nav>

      {open && (
        <motion.div initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }} className="mx-4 mt-2 rounded-3xl border border-white/50 bg-white/90 p-4 shadow-luxury backdrop-blur dark:border-white/15 dark:bg-black/80 md:hidden">
          {NAV_LINKS.map((item) => (
            <NavLink key={item.label} to={item.to} className="block py-2 text-sm" onClick={() => setOpen(false)}>{item.label}</NavLink>
          ))}
        </motion.div>
      )}
    </header>
  )
}

export default Navbar
