import { useState } from 'react'
import { FaWhatsapp, FaTimes } from 'react-icons/fa'

export default function FloatingContact() {
  const [open, setOpen] = useState(false)
  const whatsappUrl = 'https://wa.me/14153263630?text=Hi%2C%20I%20want%20to%20buy%20a%20digital%20product.'

  return (
    <div className="fixed z-50 bottom-5 right-5 flex flex-col items-end gap-3">
      {open && (
        <button
          type="button"
          onClick={() => { window.location.href = whatsappUrl }}
          className="w-10 h-10 rounded-full grid place-items-center shadow-lg text-white"
          style={{ backgroundImage: 'linear-gradient(135deg,#22c55e,#16a34a)'}}
          aria-label="WhatsApp"
        >
          <FaWhatsapp size={16} />
        </button>
      )}

      <button
        onClick={()=>setOpen(v=>!v)}
        className="w-12 h-12 rounded-full grid place-items-center shadow-xl text-white"
        style={{ backgroundImage: open
          ? 'linear-gradient(135deg,#4b5563,#111827)'
          : 'linear-gradient(135deg,#22c55e,#16a34a)'}}
        aria-label={open ? 'Close contact menu' : 'Open contact menu'}
      >
        {open ? <FaTimes size={12} /> : <FaWhatsapp size={16} />}
      </button>
    </div>
  )
}

