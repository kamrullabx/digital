import { Link, NavLink } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import GoogleWord from './GoogleWord.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [lastY, setLastY] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 10)
      setHidden(y > lastY && y > 80) // hide when scrolling down past 80px
      setLastY(y)
    }
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-semibold inline-flex items-center transition-colors ${isActive ? 'bg-white/10 text-white' : 'text-white/90 hover:text-white hover:bg-white/10'}`

  return (
    <header className={`fixed top-0 inset-x-0 z-40 transition-transform duration-300 ${hidden ? '-translate-y-full' : 'translate-y-0'} ${scrolled ? 'bg-slate-950/70 backdrop-blur border-b border-white/10 shadow-md' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-extrabold text-lg text-white drop-shadow">
            <span className="inline-block w-3 h-3 rounded-full bg-brand-400 animate-floaty"></span>
            <GoogleWord text="ELITE DIGITAL TOOL" />
          </Link>

          <div className="hidden md:flex items-center gap-2">
            <NavLink to="/" end className={linkClass} onClick={()=>window.scrollTo({top:0, behavior:'smooth'})}>Home</NavLink>
            <NavLink to="/about" className={linkClass}>About</NavLink>
            <NavLink to="/contact" className={linkClass}>Contact</NavLink>
            <NavLink to="/privacy" className={linkClass}>Privacy</NavLink>
          </div>

          <button className="md:hidden text-white" onClick={()=>setOpen(true)} aria-label="Open menu">
            <FaBars size={20} />
          </button>
        </div>

        {open && (
          <div className="md:hidden absolute right-4 top-16 w-64 rounded-2xl border border-white/20 bg-black/80 backdrop-blur-xl p-3 shadow-2xl animate-fade-in">
            <div className="flex justify-end">
              <button className="text-white hover:text-rose-300 transition" onClick={()=>setOpen(false)} aria-label="Close menu"><FaTimes size={18} /></button>
            </div>
            <nav className="mt-2 grid gap-1">
              {[
                { to: '/', label: 'Home', exact: true },
                { to: '/about', label: 'About' },
                { to: '/contact', label: 'Contact' },
                { to: '/privacy', label: 'Privacy' },
              ].map(({ to, label, exact }) => (
                <NavLink
                  key={label}
                  to={to}
                  end={exact}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-white/15 text-white shadow-inner border border-white/20'
                        : 'text-white/85 hover:text-white hover:bg-white/10'
                    }`
                  }
                  onClick={()=>{
                    setOpen(false)
                    if (to === '/') window.scrollTo({top:0, behavior:'smooth'})
                  }}
                >
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  )              
}

