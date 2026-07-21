import SectionWrapper from './SectionWrapper'
import { BUSINESS } from '../constants/siteContent'

function InstagramFeed() {
  const cards = Array.from({ length: 6 }, (_, idx) => `https://images.unsplash.com/photo-${[1511988617509, 1489515217757, 1521572267360, 1493666438817, 1519741497674, 1487412720507][idx]}-a57c8a288659?auto=format&fit=crop&w=700&q=80`)

  return (
    <SectionWrapper title="Instagram" subtitle="A glimpse into our latest handcrafted stories.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((img, idx) => (
          <img key={idx} src={img} alt={`Instagram post ${idx + 1}`} className="luxury-card h-60 w-full object-cover" loading="lazy" />
        ))}
      </div>
      <div className="mt-8 text-center">
        <a href={BUSINESS.instagram} target="_blank" rel="noreferrer" className="premium-btn bg-primary text-white">Follow @memorizz</a>
      </div>
    </SectionWrapper>
  )
}

export default InstagramFeed
