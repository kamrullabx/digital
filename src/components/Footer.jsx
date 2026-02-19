import { FaWhatsapp, FaGoogleDrive, FaMagic, FaVideo, FaGoogle, FaInfoCircle, FaPhoneAlt, FaShieldAlt } from 'react-icons/fa'
import GoogleWord from './GoogleWord.jsx'
import { Link } from 'react-router-dom'

export default function Footer() {
  const whatsappUrl = 'https://wa.me/14153263630?text=Hi%2C%20I%27d%20like%20to%20buy%20a%20product.'
  return (
    <footer className="bg-slate-950 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="text-center sm:text-left">
          <Link to="/" className="flex items-center justify-center sm:justify-start gap-2 font-extrabold text-lg text-fuchsia-300 drop-shadow" onClick={()=>window.scrollTo({top:0, behavior:'smooth'})}>
            <span className="inline-block w-3 h-3 rounded-full bg-brand-400"></span>
            <GoogleWord text="ELITE DIGITAL TOOL" />
          </Link>
          <p className="mt-3 text-white/80 text-sm">Premium digital products with fast delivery, secure checkout, and friendly support. Instant activation, 24/7 customer service, and yearly plans available.</p>
        </div>
        <div className="text-center sm:text-left">
          <div className="font-semibold mb-3 text-sky-300">Products</div>
          <ul className="space-y-2 text-sm">
            <li><a href="#products" className="inline-flex justify-center sm:justify-start items-center gap-2 text-sky-200 hover:text-sky-100"><FaGoogleDrive /> Google One</a></li>
            <li><a href="#products" className="inline-flex justify-center sm:justify-start items-center gap-2 text-pink-200 hover:text-pink-100"><FaMagic /> Gemini Pro</a></li>
            <li><a href="#products" className="inline-flex justify-center sm:justify-start items-center gap-2 text-indigo-200 hover:text-indigo-100"><FaVideo /> Google Meet Pro</a></li>
            <li><a href="#products" className="inline-flex justify-center sm:justify-start items-center gap-2 text-rose-200 hover:text-rose-100"><FaGoogle /> Veo3 Pro</a></li>
          </ul>
        </div>
        <div className="text-center sm:text-left">
          <div className="font-semibold mb-3 text-indigo-300">Company</div>
          <ul className="space-y-2 text-sm">
            <li><a href="/free-tools" className="inline-flex justify-center sm:justify-start items-center gap-2 text-indigo-200 hover:text-indigo-100"><FaInfoCircle /> Free Tools</a></li>
            <li><a href="/about" className="inline-flex justify-center sm:justify-start items-center gap-2 text-indigo-200 hover:text-indigo-100"><FaInfoCircle /> About</a></li>
            <li><a href="/contact" className="inline-flex justify-center sm:justify-start items-center gap-2 text-indigo-200 hover:text-indigo-100"><FaPhoneAlt /> Contact</a></li>
            <li><a href="/privacy" className="inline-flex justify-center sm:justify-start items-center gap-2 text-indigo-200 hover:text-indigo-100"><FaShieldAlt /> Privacy</a></li>
          </ul>
        </div>
        <div className="text-center sm:text-left">
          <div className="font-extrabold mb-3 text-emerald-300 tracking-wide">Get in touch</div>
          <div className="flex flex-col gap-3 max-w-xs mx-auto sm:mx-0">
            <button type="button" onClick={()=>{ window.location.href = whatsappUrl }} className="inline-flex justify-center sm:justify-start items-center gap-2 px-4 h-11 sm:h-12 rounded-lg text-sm sm:text-base font-semibold tracking-wide text-white w-full" style={{backgroundImage:'linear-gradient(135deg,#22c55e,#16a34a)'}}>
              <FaWhatsapp size={16} /> WhatsApp
            </button>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 text-xs text-white/60 flex flex-col sm:flex-row items-center gap-2 justify-center sm:justify-between text-center">
          <div>© {new Date().getFullYear()} ELITE DIGITAL TOOL</div>
          <div className="flex items-center gap-4">
            <a href="/privacy" className="hover:text-white">Privacy</a>
            <a href="/contact" className="hover:text-white">Support</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

