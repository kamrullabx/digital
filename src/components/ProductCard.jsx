import { useState } from 'react'
import { FaFacebook, FaWhatsapp, FaBoxOpen } from 'react-icons/fa'
import BuyModal from './BuyModal.jsx'
import { Link } from 'react-router-dom'

export default function ProductCard({ name, description, price, oldPrice, isFree, highlight, onBuy, extraAction, icon: Icon, accent = 'from-brand-500 to-fuchsia-500', tone = 'sky', variants = [], promo, promoNote, note, stockout, pricingInfo }) {
  const [open, setOpen] = useState(false)
  const displayPrice = isFree ? 'Free' : price
  const palettes = {
    sky: { icon: 'text-sky-600', title: 'text-sky-900' },
    emerald: { icon: 'text-emerald-600', title: 'text-emerald-900' },
    indigo: { icon: 'text-indigo-600', title: 'text-indigo-900' },
    violet: { icon: 'text-violet-600', title: 'text-violet-900' },
    fuchsia: { icon: 'text-fuchsia-600', title: 'text-fuchsia-900' },
    rose: { icon: 'text-rose-600', title: 'text-rose-900' },
    orange: { icon: 'text-orange-600', title: 'text-orange-900' },
  }
  const palette = palettes[tone] || palettes.sky

  return (
    <div className={`card relative overflow-hidden h-full flex flex-col ${highlight ? 'accent-ring ring-emerald-300' : ''}`}>
      <div className={`absolute inset-0 opacity-[.12] bg-gradient-to-br ${accent}`} />
      <div className="card-body relative flex flex-col flex-grow">
        <span className="badge-price absolute top-4 right-4">{displayPrice}</span>
        {promo && (
          <div className="absolute top-4 left-4 flex flex-col items-start gap-1">
            <span className="px-2 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-700 border border-rose-200 shadow-sm">{promo}</span>
            {promoNote && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/80 text-rose-700 border border-rose-200 shadow-sm">
                {promoNote}
              </span>
            )}
          </div>
        )}
        <div className="flex flex-col flex-grow">
          <div className="flex flex-col items-center gap-3">
            <div className={`w-12 h-12 rounded-xl bg-white/90 border border-white/70 flex items-center justify-center shadow-card ${palette.icon}`}>
              {Icon ? <Icon size={20} aria-hidden="true" /> : <FaBoxOpen size={18} aria-hidden="true" />}
            </div>
            <div className="text-center">
              <h3 className={`text-base sm:text-lg font-semibold leading-snug ${palette.title}`}>{name}</h3>
              {highlight && <span className="badge badge-free mt-1">Free Tool</span>}
            </div>
          </div>

          <p className="mt-3 text-slate-600 text-sm sm:text-base text-center">{description}</p>

          {pricingInfo && (
            <div className="mt-3 text-center text-sm font-semibold">
              {pricingInfo.split(',').map((part, index) => {
                const colors = [
                  'text-blue-700',
                  'text-emerald-700',
                  'text-purple-700',
                ]
                return (
                  <span key={index} className={colors[index % colors.length]}>
                    {part.trim()}
                    {index < pricingInfo.split(',').length - 1 && <span className="text-slate-400">, </span>}
                  </span>
                )
              })}
            </div>
          )}

          {variants.length > 0 && (
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {variants.map((v, index) => {
                const colors = [
                  { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-200' },
                  { bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-200' },
                  { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-200' },
                ]
                const color = colors[index % colors.length]
                return (
                  <span key={v} className={`px-2 py-0.5 rounded-full text-xs font-semibold ${color.bg} ${color.text} border ${color.border}`}>{v}</span>
                )
              })}
            </div>
          )}

          {oldPrice && (
            <div className="mt-2 text-center text-sm">
              <span className="text-slate-400 line-through mr-2">{oldPrice}</span>
              <span className="text-emerald-600 font-semibold">Now {displayPrice}</span>
            </div>
          )}

          {note && (
            <div className="mt-2 text-center">
              <span className="inline-block px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-semibold bg-red-50 text-red-600 border border-red-200">
                {note} {stockout && <span className="font-bold">(Stock Out)</span>}
              </span>
            </div>
          )}

          <div className="mt-auto pt-6 pb-2 flex flex-wrap items-center justify-center gap-2">
            {/* For free tool, only show extra action (Open Now) */}
            {isFree && highlight ? (
              <div className="w-full flex justify-center">{extraAction}</div>
            ) : (
              <button className="btn-cta w-full sm:w-auto min-w-[120px]" onClick={()=>{ setOpen(true); onBuy && onBuy(); }}>Buy Now</button>
            )}
          </div>
        </div>
        <BuyModal open={open} onClose={()=>setOpen(false)} productName={name} inline={true} />
      </div>
    </div>
  )
}

