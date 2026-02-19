import { FaWhatsapp, FaTimes } from 'react-icons/fa'

export default function BuyModal({ open, onClose, productName, inline = true }) {
  if (!open) return null
  const whatsappUrl = `https://wa.me/14153263630?text=${encodeURIComponent("I'm interested in "+productName)}`

  if (inline) {
    return (
      <div className="popover" role="dialog" aria-modal="true">
        <div className="popover-backdrop" onClick={onClose} />
        <div className="popover-panel">
          <div className="relative">
            <button
              type="button"
              onClick={onClose}
              className="absolute -right-2 -top-2 w-8 h-8 rounded-full bg-white border border-white/70 shadow-md flex items-center justify-center text-rose-500 hover:bg-rose-500 hover:text-white transition-all duration-200"
              aria-label="Close"
            >
              <FaTimes size={14} />
            </button>
            <h4 className="text-xs font-semibold text-slate-900 text-center w-full">Contact to Purchase</h4>
          </div>
          <div className="mt-2 text-xs text-slate-700 text-center">{productName}</div>
          <div className="mt-3 flex items-center justify-center gap-3">
            <button type="button" onClick={()=> { window.location.href = whatsappUrl }} className="w-10 h-10 rounded-full grid place-items-center text-white shadow-md transition-transform duration-150 hover:scale-105 hover:shadow-lg hover:brightness-110" style={{backgroundImage:'linear-gradient(135deg,#22c55e,#16a34a)'}} aria-label="WhatsApp">
              <FaWhatsapp size={16} />
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Fallback: full-screen modal
  return (
    <div className="modal" aria-modal="true" role="dialog">
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-panel">
        <div className="p-5 border-b border-slate-100 relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 w-9 h-9 rounded-full bg-white border border-white/70 shadow-md flex items-center justify-center text-rose-500 hover:bg-rose-500 hover:text-white transition-all duration-200"
            aria-label="Close"
          >
            <FaTimes size={16} />
          </button>
          <h3 className="text-lg font-semibold text-center">Contact to Purchase</h3>
        </div>
        <div className="p-6 space-y-5">
          <p className="text-slate-700">Contact about <span className="font-semibold">{productName}</span></p>
          <div className="flex items-center justify-center gap-4">
            <button type="button" onClick={()=> { window.location.href = whatsappUrl }} className="w-12 h-12 rounded-full grid place-items-center text-white shadow-md transition-transform duration-150 hover:scale-105 hover:shadow-lg hover:brightness-110" style={{backgroundImage:'linear-gradient(135deg,#22c55e,#16a34a)'}} aria-label="WhatsApp">
              <FaWhatsapp />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

