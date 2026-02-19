import { FaIdBadge, FaPuzzlePiece, FaMagic, FaArrowRight, FaShieldAlt, FaBolt, FaWrench } from 'react-icons/fa'
import SEO from '../components/SEO.jsx'

export default function FreeTools() {
  return (
    <>
      <SEO 
        title="Free Tools"
        description="Access free online tools including Student ID Card Generator, FixLab Windows & Office Activation, IP8 Privacy Inspector, and more. All tools are free to use, instant, and private."
        keywords="free tools, student ID generator, FixLab, IP8, online tools, free utilities, student ID card maker"
        canonical="/free-tools"
      />
      <section className="relative py-14">
      <div className="pointer-events-none absolute -top-10 -left-10 w-60 h-60 rounded-full bg-fuchsia-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -right-16 w-72 h-72 rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-white/90">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl font-extrabold tracking-tight gradient-text">Try free tools</h2>
          <div className="mt-3 h-1 w-32 mx-auto rounded-full bg-gradient-to-r from-emerald-400 via-indigo-400 to-fuchsia-400" />
          <p className="mt-4 text-white/85">We are adding more free utilities here. Start with the Student ID generator.</p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ToolCard icon={<FaIdBadge className="text-emerald-300"/>} title="Student ID Card Generator" to="/student-id/index.html" desc="Create and download a simple student ID in seconds." />
          <ToolCard icon={<FaWrench className="text-amber-300"/>} title="FixLab — Windows & Office Activation" to="https://fixlab.pages.dev/" desc="Open external activation toolkit in a new tab." />
          <ToolCard icon={<FaShieldAlt className="text-cyan-300"/>} title="IP8 — My IP & Privacy Inspector" to="https://ip8.com/" desc="Check your IP, DNS leaks, WebRTC, and privacy score." />
          <ToolCard icon={<FaPuzzlePiece className="text-indigo-300"/>} title="Image to puzzle (coming soon)" disabled desc="Turn an image into a printable puzzle." />
          <ToolCard icon={<FaMagic className="text-fuchsia-300"/>} title="Text beautifier (coming soon)" disabled desc="Format and beautify plain text." />
        </div>
      </div>
    </section>
    </>
  )
}

function ToolCard({ icon, title, to, desc, disabled }) {
  const isExternal = typeof to === 'string' && /^https?:\/\//.test(to)
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-white/10 border border-white/15 backdrop-blur p-5 transition-all ${disabled ? 'opacity-60' : 'hover:shadow-glow hover:-translate-y-0.5'}`}>
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-white/15 grid place-items-center text-xl">{icon}</div>
        <div className="min-w-0">
          <div className="font-semibold text-white truncate">{title}</div>
          <div className="text-sm text-white/80 mt-1">{desc}</div>
          {!disabled && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-white/85">
              <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 bg-white/10 border border-white/15"><FaBolt /> Instant</span>
              <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 bg-white/10 border border-white/15"><FaShieldAlt /> Private</span>
              <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 bg-white/10 border border-white/15">Free</span>
            </div>
          )}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-center">
        {disabled ? (
          <span className="inline-block rounded-full px-3 py-1 text-xs text-white/80 bg-white/10 border border-white/15">Coming soon</span>
        ) : (
          <a href={to} className="btn-cta inline-flex items-center gap-2 transition-all hover:scale-105 hover:shadow-lg hover:gap-3" target={isExternal ? "_blank" : "_self"} rel={isExternal ? "noopener noreferrer" : undefined}>
            Open Now <FaArrowRight />
          </a>
        )}
      </div>
    </div>
  )
}



