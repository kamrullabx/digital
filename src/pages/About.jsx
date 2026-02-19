import { FaBolt, FaShieldAlt, FaWhatsapp, FaStar, FaClock, FaUsers, FaRocket, FaAward, FaCheckCircle, FaQuestionCircle } from 'react-icons/fa'
import SEO from '../components/SEO.jsx'

export default function About() {
  return (
    <>
      <SEO 
        title="About Us"
        description="Learn about ELITE DIGITAL TOOL - Premium digital products provider. Google One, Gemini Pro, Google Meet Pro, Veo3 Pro. Fast delivery, secure checkout, 24/7 support. Genuine products at discounted prices."
        keywords="about ELITE DIGITAL TOOL, digital products seller, Google One seller, Gemini Pro provider, trusted seller, fast delivery digital products"
        canonical="/about"
      />
      <section className="relative py-14 overflow-hidden">
      {/* Decorative glows */}
      <div className="pointer-events-none absolute -top-10 -left-10 w-60 h-60 rounded-full bg-fuchsia-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -right-16 w-72 h-72 rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-white/90">
        {/* Hero */}
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-4xl font-extrabold tracking-tight gradient-text">About Elite Digital Tool</h2>
            <div className="mt-3 h-1 w-32 mx-auto rounded-full bg-gradient-to-r from-emerald-400 via-indigo-400 to-fuchsia-400" />
            <p className="mt-4 text-lg text-white/90">
              We provide premium digital products at friendly prices: Google One, Gemini Pro, Google Meet Pro and Veo3 Pro, with fast delivery and helpful support.
            </p>
            <ul className="mt-4 space-y-2 text-white/85 text-sm">
              <li className="flex items-center gap-2"><FaCheckCircle className="text-emerald-300"/> Genuine products and clear instructions</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-emerald-300"/> Optional own‑email activation</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-emerald-300"/> Priority WhatsApp support</li>
            </ul>
          </div>
          {/* KPIs */}
          <div className="grid grid-cols-3 gap-4">
          <div className="bg-white/10 rounded-xl p-4 text-center border border-white/15 backdrop-blur">
            <div className="text-2xl font-extrabold text-white">4.9</div>
            <div className="text-amber-300 inline-flex items-center gap-1 text-sm justify-center"><FaStar/> rating</div>
          </div>
          <div className="bg-white/10 rounded-xl p-4 text-center border border-white/15 backdrop-blur">
            <div className="text-2xl font-extrabold text-white">10k+</div>
            <div className="text-white/80 text-sm">buyers</div>
          </div>
          <div className="bg-white/10 rounded-xl p-4 text-center border border-white/15 backdrop-blur">
            <div className="text-2xl font-extrabold text-white">60+</div>
            <div className="text-white/80 text-sm">countries</div>
          </div>
        </div>
        </div>

        {/* Features grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Feature icon={<FaBolt className="text-emerald-300"/>} title="Instant delivery" desc="Most orders complete in minutes." />
          <Feature icon={<FaShieldAlt className="text-indigo-300"/>} title="Secure & trusted" desc="Protected checkout and verified vendors." />
          <Feature icon={<FaClock className="text-amber-300"/>} title="24/7 help" desc="We reply quickly on WhatsApp." />
          <Feature icon={<FaUsers className="text-fuchsia-300"/>} title="10k+ buyers" desc="Repeat customers from many countries." />
          <Feature icon={<FaAward className="text-rose-300"/>} title="Quality first" desc="Genuine products and clear guidance." />
          <Feature icon={<FaCheckCircle className="text-emerald-300"/>} title="Own email & family" desc="Options where available — simple setup." />
        </div>

        {/* How it works */}
        <div className="mt-10 grid lg:grid-cols-2 gap-8">
          <div>
            <h3 className="font-semibold text-white">How it works</h3>
            <ol className="mt-3 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <Step n="1" text="Choose your product and place order." />
              <Step n="2" text="We deliver setup instructions on WhatsApp." />
              <Step n="3" text="Enjoy your plan; we’re here 24/7 if you need help." />
            </ol>
          </div>

          {/* FAQ */}
          <div>
            <h3 className="font-semibold text-white inline-flex items-center gap-2"><FaQuestionCircle/> FAQ</h3>
            <div className="mt-3 space-y-2">
              <Faq q="How fast is delivery?" a="Within 10 minutes after payment in most cases." />
              <Faq q="Do you support own‑email setup?" a="Yes, if the plan allows it we can activate on your Google account with a temporary password." />
              <Faq q="Which payments do you accept?" a="International: Binance. Local (Bangladesh): bKash, Nagad, Rocket, Bank transfer." />
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 flex items-center justify-center gap-3">
          <button type="button" onClick={()=>{ window.location.href = 'https://wa.me/14153263630?text=Hi%2C%20I%20want%20to%20chat%20about%20your%20products.' }} className="inline-flex items-center gap-2 px-5 h-12 rounded-full text-base font-semibold text-white" style={{backgroundImage:'linear-gradient(135deg,#22c55e,#16a34a)'}}><FaWhatsapp/> Chat on WhatsApp</button>
          <a href="/#products" className="inline-flex items-center gap-2 px-5 h-12 rounded-full text-base font-semibold text-white/90 bg-white/10 border border-white/15"><FaRocket/> Explore products</a>
        </div>
      </div>
    </section>
    </>
  )
}

function Feature({ icon, title, desc }) {
  return (
    <div className="bg-white/10 rounded-xl p-4 border border-white/15 transition-shadow hover:shadow-glow">
      <div className="flex items-start gap-3">
        <span className="text-xl">{icon}</span>
        <div>
          <div className="font-semibold text-white">{title}</div>
          <div className="text-sm text-white/80">{desc}</div>
        </div>
      </div>
    </div>
  )
}

function Step({ n, text }) {
  return (
    <li className="flex items-start gap-3 bg-white/10 rounded-xl p-4 border border-white/15">
      <div className="w-7 h-7 rounded-full bg-white/15 text-white grid place-items-center font-bold">{n}</div>
      <div className="text-sm text-white/90">{text}</div>
    </li>
  )
}

function Faq({ q, a }) {
  return (
    <details className="bg-white/10 rounded-xl p-4 border border-white/15">
      <summary className="cursor-pointer text-white font-semibold">{q}</summary>
      <p className="mt-2 text-white/80 text-sm">{a}</p>
    </details>
  )
}

