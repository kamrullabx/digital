import ProductCard from '../components/ProductCard.jsx'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { FaGoogleDrive, FaGoogle, FaVideo, FaMagic, FaIdBadge, FaCheckCircle, FaShieldAlt, FaBolt, FaStar, FaRobot, FaSearch, FaPalette } from 'react-icons/fa'
import Flag from '../components/Flag.jsx'
import SEO from '../components/SEO.jsx'

const products = [
  {
    name: 'Student ID Card Generator',
    description: 'Create professional student ID cards instantly. Customize with your photo, name, student ID number, institution details, and more. Download high-quality ID cards in seconds, completely free.',
    price: '$0',
    isFree: true,
    highlight: true,
    accent: 'from-emerald-500 to-teal-500',
    icon: FaIdBadge,
    tone: 'emerald',
  },
  {
    name: 'Google AI Pro (2 TB)',
    description: 'High-capacity plan for power users. Supports own email and family invite.',
    price: '$2.99/mo',
    accent: 'from-sky-500 to-blue-600',
    icon: FaGoogleDrive,
    tone: 'sky',
    variants: ['2 TB', 'Own email', 'Family invite'],
    oldPrice: '$19.99/mo',
    promo: 'Discount',
    promoNote: 'Ends soon',
    note: 'YEARLY AVAILABLE',
  },
  {
    name: 'ChatGPT Go (1 Year)',
    description: 'Special offer: GPT-5 access, expanded messaging, faster image creation, longer memory, projects & custom GPTs.',
    price: '$25/year',
    accent: 'from-emerald-500 to-teal-500',
    icon: FaRobot,
    tone: 'emerald',
    variants: ['GPT-5 Access', 'Expanded Features', '1 Year Plan'],
    oldPrice: '$60/year',
    promo: 'Special Offer',
    promoNote: 'Ends soon',
    note: 'YEARLY AVAILABLE',
  },
  {
    name: 'Google AI Ultra (VEO3)',
    description: 'Make unlimited high-quality videos with Flow, Whisk, and Veo 3. Monthly plan includes 45,000 credits for your creative projects.',
    price: '$15.99/mo',
    accent: 'from-rose-500 to-orange-500',
    icon: FaGoogle,
    tone: 'rose',
    variants: ['Flow access', 'Whisk access', '45,000 credits'],
    oldPrice: '$249.99',
    promo: 'Discount',
    note: 'MONTHLY ONLY',
  },
  {
    name: 'Perplexity Pro',
    description: 'AI-powered search and research assistant with all premium features included.',
    price: '$4.99/mo',
    accent: 'from-cyan-500 to-blue-500',
    icon: FaSearch,
    tone: 'cyan',
    variants: ['Own email', 'No share', 'All features'],
    oldPrice: '$20/mo',
    promo: 'Discount',
    note: 'MONTHLY AVAILABLE',
  },
  {
    name: 'Google Meet Pro',
    description: 'Premium video conferencing with extended meeting duration, larger participant capacity, recording, and advanced features.',
    price: '$4.99/mo',
    accent: 'from-violet-500 to-indigo-500',
    icon: FaVideo,
    tone: 'violet',
    oldPrice: '$12/mo',
    promo: 'Discount',
    note: 'YEARLY AVAILABLE',
  },
  {
    name: 'Gemini Pro',
    description: 'Advanced AI assistance with enhanced reasoning, multimodal capabilities, code generation, and extended context for maximum productivity.',
    price: '$2.99/mo',
    accent: 'from-fuchsia-500 to-pink-500',
    icon: FaMagic,
    tone: 'fuchsia',
    oldPrice: '$29/mo',
    promo: 'Discount',
    note: 'YEARLY AVAILABLE',
  },
  {
    name: 'Google One',
    description: 'Entry storage tier for individuals. Supports own email and family invite.',
    price: '$1.50/mo',
    accent: 'from-sky-500 to-blue-600',
    icon: FaGoogleDrive,
    tone: 'sky',
    variants: ['100 GB', 'Own email', 'Family invite'],
    oldPrice: '$1.99/mo',
    promo: 'Discount',
    note: 'YEARLY AVAILABLE',
  },
  {
    name: 'Canva Pro',
    description: 'Professional design tools with millions of templates, premium assets, and advanced features for creators.',
    price: '$2/mo',
    accent: 'from-pink-500 to-rose-500',
    icon: FaPalette,
    tone: 'rose',
    variants: ['Own email', 'Invite'],
    oldPrice: '$12.99/mo',
    promo: 'Discount',
    note: 'YEARLY AVAILABLE',
    pricingInfo: 'Monthly: $2/mo, Yearly: $15/year, 3 Year: $35',
  },
]

export default function Home() {
  return (
    <>
      <SEO 
        title="Home"
        description="Get premium digital products including Google One (100GB & 2TB), Gemini Pro, Google Meet Pro, Veo3 Pro, Perplexity Pro, ChatGPT Go, Canva Pro, and free Student ID Card Generator. Discounted prices with instant activation. Fast delivery, secure checkout, 24/7 support."
        keywords="Google One 100GB, Google One 2TB, Gemini Pro, Google Meet Pro, Veo3 Pro, Perplexity Pro, ChatGPT Go, Canva Pro, student ID generator, cloud storage, AI assistant, video conferencing, AI search, design tools, digital products, discounted prices"
        canonical="/"
      />
      <section>
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-900 to-fuchsia-900">
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="text-center lg:text-left space-y-4">
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1] text-white drop-shadow">
                Level up with
                <span className="block gradient-text">modern digital tools</span>
              </h1>
              <p className="mt-4 text-xl text-white/85 max-w-2xl mx-auto lg:mx-0">
                Get Google One, Gemini Pro, Google Meet Pro, Veo3 Pro, plus our free Student ID Card Generator.
              </p>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-white/95 text-sm">
                <div className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-2"><FaBolt aria-hidden="true" /> Fast delivery</div>
                <div className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-2"><FaShieldAlt aria-hidden="true" /> Secure & trusted</div>
                <div className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-2"><FaCheckCircle aria-hidden="true" /> 24/7 support</div>
              </div>
              <div className="mt-6 flex items-center gap-3 justify-center lg:justify-start">
                <Link to="/free-tools" className="btn-cta">Try Free Tool</Link>
                <a href="#products" className="btn btn-primary">Explore Products</a>
              </div>
              <div className="mt-4 flex items-center justify-center lg:justify-start">
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 shadow-lg">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_,i)=> (
                      <FaStar key={i} aria-hidden="true" size={18} className="text-amber-400 drop-shadow-sm" />
                    ))}
                  </div>
                  <div className="h-4 w-px bg-white/30"></div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-white font-extrabold text-lg bg-gradient-to-r from-amber-300 to-yellow-300 bg-clip-text text-transparent">4.9</span>
                    <span className="text-white/60 text-sm">/5</span>
                  </div>
                  <div className="h-4 w-px bg-white/30"></div>
                  <span className="text-white/90 text-sm font-semibold">1,200+ buyers</span>
                </div>
              </div>
              <div className="mt-4 flex justify-center">
                <div className="notice-marquee">
                  <div className="notice-track">
                    <span className="notice-item notice-item-1">All offer discounts end very soon — buy first!</span>
                    <span className="notice-item notice-item-2">All offer discounts end very soon — buy first!</span>
                    <span className="notice-item notice-item-3">All offer discounts end very soon — buy first!</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative mt-12 lg:mt-0 max-w-md mx-auto lg:mx-0">
              <div className="absolute -top-8 -right-8 w-48 h-48 rounded-full bg-fuchsia-400/30 blur-3xl" aria-hidden="true" />
              <div className="absolute -bottom-8 -left-8 w-48 h-48 rounded-full bg-sky-400/30 blur-3xl" aria-hidden="true" />
              <div className="relative rounded-3xl border border-white/30 bg-white/10 backdrop-blur p-6 shadow-2xl">
                <div className="text-white/95 font-semibold">Your digital hub</div>
                <div className="mt-4 grid gap-3">
                  <div className="flex items-center gap-3 bg-white/15 border border-white/20 rounded-xl p-3">
                    <FaGoogleDrive className="text-sky-200 text-xl" aria-hidden="true" />
                    <div className="text-white/90">Google One • extra storage</div>
                  </div>
                  <div className="flex items-center gap-3 bg-white/15 border border-white/20 rounded-xl p-3">
                    <FaMagic className="text-pink-200 text-xl" aria-hidden="true" />
                    <div className="text-white/90">Gemini Pro • AI assistant</div>
                  </div>
                  <div className="flex items-center gap-3 bg-white/15 border border-white/20 rounded-xl p-3">
                    <FaVideo className="text-indigo-200 text-xl" aria-hidden="true" />
                    <div className="text-white/90">Google Meet Pro • premium calls</div>
                  </div>
                  <div className="flex items-center gap-3 bg-white/15 border border-white/20 rounded-xl p-3">
                    <FaIdBadge className="text-emerald-200" aria-hidden="true" />
                    <div className="text-white/90">Free Student ID • create & download</div>
                  </div>
                </div>
                {/* Action removed per request */}
              </div>
            </div>
          </div>

          <section id="products" className="mt-10" aria-labelledby="products-heading">
            <h2 id="products-heading" className="sr-only">Products</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard
                key={p.name}
                name={p.name}
                description={p.description}
                price={p.price}
                isFree={p.isFree}
                highlight={p.highlight}
                accent={p.accent}
                icon={p.icon}
                tone={p.tone}
                extraAction={p.highlight ? (
                  <a href="/student-id/index.html" className="btn-cta min-w-[120px]">Open Now</a>
                ) : null}
                variants={p.variants}
                promo={p.promo}
                promoNote={p.promoNote}
                oldPrice={p.oldPrice}
                note={p.note}
                stockout={p.stockout}
                pricingInfo={p.pricingInfo}
              />
            ))}
            </div>
          </section>

          {/* Testimonials */}
          <section className="mt-16" aria-labelledby="testimonials-heading">
            <h2 id="testimonials-heading" className="text-white text-2xl font-bold text-center">What buyers say</h2>
            {/* Static row (4 cards, 4 countries) */}
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="card bg-white/95">
                <div className="card-body">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-600 text-white grid place-items-center font-bold">RH</div>
                    <div>
                      <div className="font-semibold text-slate-900 flex items-center gap-2">Rohan H. <Flag code="bd" /></div>
                      <div className="text-amber-500 text-sm">★★★★★</div>
                    </div>
                  </div>
                  <p className="mt-3 text-slate-700">Open Now tool is great, and Google One delivered fast.</p>
                </div>
              </div>
              <div className="card bg-white/95">
                <div className="card-body">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-700 text-white grid place-items-center font-bold">NS</div>
                    <div>
                      <div className="font-semibold text-slate-900 flex items-center gap-2">Nusrat S. <Flag code="gb" /></div>
                      <div className="text-amber-500 text-sm">★★★★★</div>
                    </div>
                  </div>
                  <p className="mt-3 text-slate-700">Trusted seller. Family invite worked perfectly.</p>
                </div>
              </div>
              {/* Two more countries */}
              <div className="card bg-white/95">
                <div className="card-body">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-orange-500 text-white grid place-items-center font-bold">RA</div>
                    <div>
                      <div className="font-semibold text-slate-900 flex items-center gap-2">Ravi A. <Flag code="in" /></div>
                      <div className="text-amber-500 text-sm">★★★★★</div>
                    </div>
                  </div>
                  <p className="mt-3 text-slate-700">Quick activation and best price for Google One.</p>
                </div>
              </div>
              <div className="card bg-white/95">
                <div className="card-body">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white grid place-items-center font-bold">JS</div>
                    <div>
                      <div className="font-semibold text-slate-900 flex items-center gap-2">James S. <Flag code="us" /></div>
                      <div className="text-amber-500 text-sm">★★★★★</div>
                    </div>
                  </div>
                  <p className="mt-3 text-slate-700">Great deal on 2 TB plan. Fast delivery.</p>
                </div>
              </div>
            </div>

            {/* Other countries marquee (RTL) */}
            <div className="mt-8 marquee">
              <div className="marquee-track">
                {/* content duplicated for seamless loop */}
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="flex items-stretch gap-4">
                    <div className="card bg-white/95 min-w-[260px]"><div className="card-body"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-orange-500 text-white grid place-items-center font-bold">RA</div><div><div className="font-semibold text-slate-900 flex items-center gap-2">Ravi A. <Flag code="in" /></div><div className="text-amber-500 text-sm">★★★★★</div></div></div><p className="mt-3 text-slate-700">Quick activation and best price for Google One.</p></div></div>
                    <div className="card bg-white/95 min-w-[260px]"><div className="card-body"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-green-600 text-white grid place-items-center font-bold">NP</div><div><div className="font-semibold text-slate-900 flex items-center gap-2">Neha P. <Flag code="in" /></div><div className="text-amber-500 text-sm">★★★★★</div></div></div><p className="mt-3 text-slate-700">Family invite worked flawlessly for all members.</p></div></div>
                    <div className="card bg-white/95 min-w-[260px]"><div className="card-body"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-teal-600 text-white grid place-items-center font-bold">AH</div><div><div className="font-semibold text-slate-900 flex items-center gap-2">Ahmed H. <Flag code="pk" /></div><div className="text-amber-500 text-sm">★★★★★</div></div></div><p className="mt-3 text-slate-700">Support was super helpful. Great experience.</p></div></div>
                    <div className="card bg-white/95 min-w-[260px]"><div className="card-body"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-teal-700 text-white grid place-items-center font-bold">ZS</div><div><div className="font-semibold text-slate-900 flex items-center gap-2">Zara S. <Flag code="pk" /></div><div className="text-amber-500 text-sm">★★★★★</div></div></div><p className="mt-3 text-slate-700">Bought Gemini Pro—works perfectly.</p></div></div>
                    <div className="card bg-white/95 min-w-[260px]"><div className="card-body"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-blue-600 text-white grid place-items-center font-bold">JS</div><div><div className="font-semibold text-slate-900 flex items-center gap-2">James S. <Flag code="us" /></div><div className="text-amber-500 text-sm">★★★★★</div></div></div><p className="mt-3 text-slate-700">Great deal on 2 TB plan. Fast delivery.</p></div></div>
                    <div className="card bg-white/95 min-w-[260px]"><div className="card-body"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-blue-700 text-white grid place-items-center font-bold">EL</div><div><div className="font-semibold text-slate-900 flex items-center gap-2">Emily L. <Flag code="us" /></div><div className="text-amber-500 text-sm">★★★★★</div></div></div><p className="mt-3 text-slate-700">Exactly as described. Trusted seller.</p></div></div>
                    <div className="card bg-white/95 min-w-[260px]"><div className="card-body"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-indigo-600 text-white grid place-items-center font-bold">OL</div><div><div className="font-semibold text-slate-900 flex items-center gap-2">Oliver L. <Flag code="gb" /></div><div className="text-amber-500 text-sm">★★★★★</div></div></div><p className="mt-3 text-slate-700">Setup took minutes. Highly recommend.</p></div></div>
                    <div className="card bg-white/95 min-w-[260px]"><div className="card-body"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-emerald-600 text-white grid place-items-center font-bold">CN</div><div><div className="font-semibold text-slate-900 flex items-center gap-2">Chinedu N. <Flag code="ng" /></div><div className="text-amber-500 text-sm">★★★★★</div></div></div><p className="mt-3 text-slate-700">Value for money. Will buy again.</p></div></div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
    </>
  )
}

