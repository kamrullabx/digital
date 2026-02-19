import { FaShieldAlt, FaLock, FaCookieBite, FaUserShield, FaMoneyBill, FaCoins, FaMobileAlt, FaUniversity, FaWhatsapp } from 'react-icons/fa'
import SEO from '../components/SEO.jsx'

export default function Privacy() {
  return (
    <>
      <SEO 
        title="Privacy Policy"
        description="Privacy policy for ELITE DIGITAL TOOL. Learn how we protect your data, payment methods accepted, data retention policies, and our commitment to your privacy. We work in private mode and never read your Gmail."
        keywords="privacy policy, data protection, ELITE DIGITAL TOOL privacy, secure payments, data privacy"
        canonical="/privacy"
      />
      <section className="relative py-14 overflow-hidden">
      <div className="pointer-events-none absolute -top-10 -left-10 w-60 h-60 rounded-full bg-fuchsia-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -right-16 w-72 h-72 rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-white/90">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl font-extrabold tracking-tight gradient-text">Privacy policy</h2>
          <div className="mt-3 h-1 w-32 mx-auto rounded-full bg-gradient-to-r from-emerald-400 via-indigo-400 to-fuchsia-400" />
          <p className="mt-4 text-white/85">We keep your information private and only collect the minimum we need to deliver your order and support you.</p>
        </div>

        {/* Sections */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Card icon={<FaUserShield className="text-emerald-300"/>} title="What we collect" items={[
            'Name or display name you share with us',
            'Contact details (WhatsApp/Facebook)',
            'Order details and delivery information',
          ]} />
          <Card icon={<FaShieldAlt className="text-indigo-300"/>} title="How we use it" items={[
            'Deliver products and provide support',
            'Verify payments and prevent abuse',
            'Improve service quality (aggregated analytics)',
          ]} />
          <Card icon={<FaCookieBite className="text-amber-300"/>} title="Cookies" items={[
            'Basic session and preference cookies only',
            'No ad tracking or invasive third‑party cookies',
          ]} />
          <Card icon={<FaLock className="text-fuchsia-300"/>} title="What we don’t do" items={[
            'We don’t sell your data',
            'We don’t store full card or wallet credentials',
            'We never read your Gmail or personal emails; for any necessary activation we use Chrome Incognito/private mode only',
            'Access shared credentials only when required and with your permission',
          ]} />
        </div>

        {/* Payments */}
        <div className="mt-10">
          <h3 className="text-xl font-bold">Payment methods</h3>
          <p className="mt-2 text-white/85">We accept secure payments through the channels below. Payment details are shared privately after order and are not stored on our servers.</p>
          <div className="mt-4 grid sm:grid-cols-2 gap-4">
            <div className="bg-white/10 rounded-xl p-4 border border-white/15 backdrop-blur">
              <div className="font-semibold text-white flex items-center gap-2"><FaMoneyBill/> International</div>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge icon={<FaCoins/>} label="Binance" />
              </div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 border border-white/15 backdrop-blur">
              <div className="font-semibold text-white flex items-center gap-2"><FaMoneyBill/> Local (Bangladesh)</div>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge icon={<FaMobileAlt/>} label="bKash" />
                <Badge icon={<FaMobileAlt/>} label="Nagad" />
                <Badge icon={<FaMobileAlt/>} label="Rocket" />
                <Badge icon={<FaUniversity/>} label="Bank transfer" />
              </div>
            </div>
          </div>
        </div>

        {/* Retention & minimal data */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Card icon={<FaLock className="text-emerald-300"/>} title="Data retention" items={[
            'Order records kept for tax/compliance reasons only',
            'Support chats kept only until delivery is completed',
          ]} />
          <Card icon={<FaUserShield className="text-indigo-300"/>} title="Minimal data" items={[
            'We only keep what is needed to deliver your order',
            'Activations are performed in Chrome Incognito/private mode',
          ]} />
        </div>

        {/* Contact note */}
        <p className="mt-8 text-white/80 text-sm inline-flex items-center gap-2"><FaWhatsapp/> Questions? Contact us on WhatsApp or via Facebook (see Contact page).</p>

        <p className="mt-3 text-white/60 text-xs">Effective: {new Date().getFullYear()} • We may update this policy to reflect changes in our practices.</p>
      </div>
    </section>
    </>
  )
}

function Card({ icon, title, items }) {
  return (
    <div className="bg-white/10 rounded-xl p-4 border border-white/15 backdrop-blur">
      <div className="flex items-start gap-3">
        <span className="text-xl">{icon}</span>
        <div>
          <div className="font-semibold text-white">{title}</div>
          <ul className="mt-2 list-disc list-inside space-y-1 text-white/80 text-sm">
            {items.map((i, idx) => <li key={idx}>{i}</li>)}
          </ul>
        </div>
      </div>
    </div>
  )
}

function Badge({ icon, label }) {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-xs text-white/90">{icon} {label}</span>
  )
}

