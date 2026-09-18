import { FaArrowUp, FaInstagram, FaWhatsapp } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import { BUSINESS, NAV_LINKS, CATEGORIES } from '../constants/siteContent'

function Footer() {
  return (
    <footer className="relative z-10 mt-24 bg-ink text-secondary">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 md:grid-cols-4">
        <div>
          <h3 className="font-display text-3xl text-white">{BUSINESS.name}</h3>
          <p className="mt-3 text-sm text-secondary/80">{BUSINESS.tagline}</p>
        </div>
        <div>
          <h4 className="font-semibold text-white">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV_LINKS.map((item) => <li key={item.label}><Link to={item.to}>{item.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white">Products</h4>
          <ul className="mt-3 space-y-2 text-sm">
            {CATEGORIES.slice(0, 4).map((cat) => <li key={cat.name}>{cat.name}</li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white">Newsletter</h4>
          <div className="mt-3 flex gap-2">
            <input className="w-full rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm" placeholder="Your email" />
            <button className="premium-btn bg-accent text-ink">Join</button>
          </div>
          <div className="mt-4 flex gap-3 text-accent">
            <a href={BUSINESS.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href={BUSINESS.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
            <a href="#top" aria-label="Back to top"><FaArrowUp /></a>
          </div>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs">© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
    </footer>
  )
}

export default Footer
