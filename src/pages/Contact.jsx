import { FaWhatsapp, FaClock, FaLanguage, FaMoneyBill, FaInfoCircle, FaGlobe, FaCoins, FaMobileAlt, FaUniversity } from 'react-icons/fa'
import SEO from '../components/SEO.jsx'

export default function Contact() {
  const whatsappUrl = 'https://wa.me/14153263630?text=Hi%2C%20I%20want%20to%20buy%20a%20digital%20product.'
  return (
    <>
      <SEO 
        title="Contact Us"
        description="Contact ELITE DIGITAL TOOL for digital products. WhatsApp and Facebook support available 24/7. Fast response time, multiple languages (English, Bangla, Hindi, Urdu). Multiple payment methods accepted."
        keywords="contact ELITE DIGITAL TOOL, WhatsApp support, digital products support, customer service, buy Google One, order Gemini Pro"
        canonical="/contact"
      />
      <section className="relative py-14 overflow-hidden">
      <div className="pointer-events-none absolute -top-10 -left-10 w-60 h-60 rounded-full bg-fuchsia-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -right-16 w-72 h-72 rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-white/90">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-4xl font-extrabold tracking-tight gradient-text">Contact us</h2>
          <div className="mt-3 h-1 w-32 mx-auto rounded-full bg-gradient-to-r from-emerald-400 via-indigo-400 to-fuchsia-400" />
          <p className="mt-4 text-white/85">We reply quickly on WhatsApp.</p>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button type="button" onClick={()=>{ window.location.href = whatsappUrl }} className="inline-flex items-center gap-2 px-6 h-12 rounded-full text-base font-semibold text-white" style={{backgroundImage:'linear-gradient(135deg,#22c55e,#16a34a)'}}>
            <FaWhatsapp /> Chat on WhatsApp
          </button>
        </div>

        <div className="mt-8 max-w-2xl mx-auto text-white/85 text-sm">
          <p>
            We usually respond within 5–15 minutes. If we’re busy, it might take a bit longer,
            but we always get back to you the same day.
          </p>
          <ul className="mt-3 space-y-1 list-disc list-inside text-white/80">
            <li>Support hours: 24/7 (priority on WhatsApp)</li>
            <li>Languages: English, Bangla, Hindi, Urdu</li>
            <li>For order issues, please include your order name and screenshot if possible.</li>
            <li>Own‑email setup (optional): if a plan needs activation on your Google account, we’ll ask for a temporary password privately on WhatsApp. Please change it right after activation.</li>
          </ul>
          <p className="mt-3 text-white/70">
            Your message is private; we only use it to respond to your request.
          </p>
        </div>

        {/* Info cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={<FaClock className="text-amber-300"/>} title="Response & delivery" desc="We reply fast and deliver within 10 minutes after payment (24/7)." />
          <InfoCard icon={<FaLanguage className="text-emerald-300"/>} title="Languages" desc="English, Bangla, Hindi, Urdu." />
          <InfoCard icon={<FaMoneyBill className="text-indigo-300"/>} title="Payments" desc={
            <div className="flex flex-wrap gap-2 mt-1">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-xs text-white/90"><FaCoins/> Binance</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-xs text-white/90"><FaMobileAlt/> bKash</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-xs text-white/90"><FaMobileAlt/> Nagad</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-xs text-white/90"><FaMobileAlt/> Rocket</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-xs text-white/90"><FaUniversity/> Bank</span>
            </div>
          } />
          <InfoCard icon={<FaInfoCircle className="text-fuchsia-300"/>} title="What to include" desc="Order name, screenshot, and your email/number for quicker help." />
          <InfoCard icon={<FaGlobe className="text-sky-300"/>} title="Service regions" desc="We serve customers worldwide." />
        </div>
      </div>
    </section>
    </>
  )
}

function InfoCard({ icon, title, desc }) {
  return (
    <div className="bg-white/10 rounded-xl p-4 border border-white/15 backdrop-blur">
      <div className="flex items-start gap-3">
        <span className="text-xl">{icon}</span>
        <div>
          <div className="font-semibold text-white">{title}</div>
          <div className="text-white/80 text-sm">{desc}</div>
        </div>
      </div>
    </div>
  )
}

