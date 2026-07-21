import SectionWrapper from './SectionWrapper'
import { BUSINESS } from '../constants/siteContent'

function ContactSection() {
  return (
    <SectionWrapper title="Contact MeMoRizz" subtitle="Let’s craft your next timeless memory together.">
      <div className="grid gap-8 lg:grid-cols-2">
        <form className="luxury-card space-y-4 p-6" aria-label="Contact form">
          <input className="w-full rounded-xl border border-primary/20 bg-white/80 px-4 py-3 text-sm dark:bg-white/5" placeholder="Name" required />
          <input className="w-full rounded-xl border border-primary/20 bg-white/80 px-4 py-3 text-sm dark:bg-white/5" type="email" placeholder="Email" required />
          <input className="w-full rounded-xl border border-primary/20 bg-white/80 px-4 py-3 text-sm dark:bg-white/5" placeholder="Phone" required />
          <textarea className="h-32 w-full rounded-xl border border-primary/20 bg-white/80 px-4 py-3 text-sm dark:bg-white/5" placeholder="Tell us about your memory gift" required />
          <button className="premium-btn w-full bg-primary text-white">Send Inquiry</button>
        </form>

        <div className="space-y-4">
          <div className="luxury-card p-6">
            <h3 className="font-display text-2xl text-primary dark:text-accent">Business Details</h3>
            <p className="mt-2 text-sm">{BUSINESS.address}</p>
            <p className="mt-1 text-sm">{BUSINESS.phone}</p>
            <p className="mt-1 text-sm">{BUSINESS.email}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={BUSINESS.whatsapp} target="_blank" rel="noreferrer" className="premium-btn bg-accent text-ink">WhatsApp</a>
              <a href={BUSINESS.instagram} target="_blank" rel="noreferrer" className="premium-btn border border-primary/20">Instagram</a>
              <a href={`tel:${BUSINESS.phone.replace(/\s/g, '')}`} className="premium-btn border border-primary/20">Call</a>
            </div>
          </div>
          <div className="luxury-card grid h-60 place-content-center p-6 text-center text-sm">Google Map Placeholder</div>
        </div>
      </div>
    </SectionWrapper>
  )
}

export default ContactSection
