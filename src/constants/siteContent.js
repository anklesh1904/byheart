import { FaGem, FaGift, FaHeart, FaLeaf, FaMagic, FaPalette, FaRocket, FaShieldAlt, FaStar, FaTruck } from 'react-icons/fa'
import { FiAperture, FiCamera, FiImage, FiUsers } from 'react-icons/fi'

export const BUSINESS = {
  name: 'MeMoRizz',
  tagline: 'Crafting Memories Into Timeless Art',
  phone: '+91 98765 43210',
  whatsapp: 'https://wa.me/919876543210',
  instagram: 'https://www.instagram.com/memorizz',
  email: 'hello@memorizz.com',
  address: 'Andheri West, Mumbai, Maharashtra, India',
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About', to: '/about' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
]

export const HERO = {
  title: 'Handcrafted Gifts That Preserve Every Memory',
  subtitle: "Premium handcrafted photo frames and personalized gifts designed to celebrate life's most meaningful moments.",
  image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=80',
}

export const CATEGORIES = [
  'Photo Frames', 'Personalized Gifts', 'Resin Art', 'Wedding Gifts',
  'Anniversary Gifts', 'Birthday Gifts', 'Baby Frames', 'Home Decor',
].map((name, index) => ({
  name,
  image: `https://images.unsplash.com/photo-${[1515934751635, 1489515217757, 1471341971476, 1511285560929, 1487412720507, 1464207687429, 1473448912268, 1493666438817][index]}-265bb39a?auto=format&fit=crop&w=900&q=80`,
}))

export const COUNTERS = [
  { label: 'Happy Customers', value: 1000, suffix: '+' },
  { label: 'Custom Orders', value: 500, suffix: '+' },
  { label: 'Customer Rating', value: 5, suffix: '★' },
  { label: 'Fast Delivery', value: 48, suffix: 'Hrs' },
]

export const BEST_SELLERS = [
  { name: 'Royal Couple Frame', price: '₹2,999', image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80' },
  { name: 'Baby Memory Box Frame', price: '₹3,499', image: 'https://images.unsplash.com/photo-1522770179533-24471fcdba45?auto=format&fit=crop&w=800&q=80' },
  { name: 'Resin Floral Keepsake', price: '₹2,499', image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80' },
  { name: 'Anniversary Gold Story Frame', price: '₹3,999', image: 'https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=800&q=80' },
]

export const BENEFITS = [
  { title: 'Premium Materials', icon: FaGem },
  { title: 'Handcrafted Excellence', icon: FaPalette },
  { title: 'Fully Customized', icon: FiAperture },
  { title: 'Luxury Packaging', icon: FaGift },
  { title: 'Fast Delivery', icon: FaTruck },
  { title: 'Affordable Luxury', icon: FaLeaf },
  { title: 'Creative Designs', icon: FaMagic },
  { title: 'Dedicated Support', icon: FaShieldAlt },
]

export const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1521335629791-ce4aec67dd53?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
]

export const TIMELINE = [
  'Choose your product',
  'Send your photos & details',
  'Approve your design preview',
  'We craft with precision',
  'Luxury packaged delivery',
]

export const TESTIMONIALS = [
  { name: 'Aanya Mehta', text: 'MeMoRizz turned our wedding moments into an heirloom piece. Truly premium!', role: 'Wedding Client' },
  { name: 'Rahul Sinha', text: 'Craftsmanship is exceptional and delivery was surprisingly quick.', role: 'Anniversary Gift' },
  { name: 'Ira Kapoor', text: 'Beautiful finish, thoughtful packaging, and flawless communication.', role: 'Baby Memory Frame' },
]

export const FAQS = [
  { q: 'Can I fully customize products?', a: 'Yes, every MeMoRizz piece is tailored with your photos, text, style, and occasion.' },
  { q: 'How long does delivery take?', a: 'Most orders are dispatched in 2–4 days and delivered within 5–7 business days.' },
  { q: 'Do you provide design previews?', a: 'Absolutely. You will approve a digital preview before we craft your final piece.' },
  { q: 'What payment methods are accepted?', a: 'UPI, cards, net banking, and wallet options are available at checkout.' },
]

export const WHY_ICONS = [FiImage, FiCamera, FiUsers, FaHeart, FaRocket, FaStar]
