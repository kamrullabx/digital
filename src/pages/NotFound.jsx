import { Link } from 'react-router-dom'
import SEO from '../components/SEO.jsx'
import { FaHome, FaSearch, FaQuestionCircle } from 'react-icons/fa'

export default function NotFound() {
  return (
    <>
      <SEO title="404 Not Found" description="The page you are looking for was not found." canonical="/404" />
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden py-20">
        {/* Animated background elements */}
        <div className="pointer-events-none absolute -top-16 -left-16 w-72 h-72 rounded-full bg-fuchsia-400/20 blur-3xl animate-pulse" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-emerald-400/20 blur-3xl animate-pulse" style={{animationDelay: '1s'}} />
        <div className="pointer-events-none absolute top-1/2 left-1/4 w-48 h-48 rounded-full bg-indigo-400/15 blur-3xl animate-pulse" style={{animationDelay: '2s'}} />
        
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center text-white/90 relative z-10">
          {/* Animated 404 with bounce */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-8xl sm:text-9xl font-extrabold leading-none animate-bounce" style={{animationDuration: '2s', animationDelay: '0s'}}>4</span>
            <span className="text-8xl sm:text-9xl font-extrabold leading-none animate-bounce" style={{animationDuration: '2s', animationDelay: '0.1s'}}>0</span>
            <span className="text-8xl sm:text-9xl font-extrabold leading-none animate-bounce" style={{animationDuration: '2s', animationDelay: '0.2s'}}>4</span>
          </div>
          
          <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight gradient-text animate-fade-in">
            Oops! Page not found
          </h1>
          <p className="mt-4 text-lg text-white/80 max-w-xl mx-auto">
            The page you're looking for seems to have wandered off. Maybe it's exploring the digital universe.
          </p>
          
          {/* Fun suggestions */}
          <div className="mt-8 grid gap-3 sm:grid-cols-3 max-w-2xl mx-auto">
            <div className="bg-white/10 backdrop-blur rounded-xl p-4 border border-white/15 hover:bg-white/15 transition-all animate-fade-in" style={{animationDelay: '0.3s'}}>
              <FaHome className="mx-auto text-2xl text-emerald-300 mb-2" />
              <div className="text-sm font-semibold">Go Home</div>
              <div className="text-xs text-white/70 mt-1">Start fresh</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4 border border-white/15 hover:bg-white/15 transition-all animate-fade-in" style={{animationDelay: '0.4s'}}>
              <FaSearch className="mx-auto text-2xl text-sky-300 mb-2" />
              <div className="text-sm font-semibold">Explore</div>
              <div className="text-xs text-white/70 mt-1">Browse products</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4 border border-white/15 hover:bg-white/15 transition-all animate-fade-in" style={{animationDelay: '0.5s'}}>
              <FaQuestionCircle className="mx-auto text-2xl text-fuchsia-300 mb-2" />
              <div className="text-sm font-semibold">Need Help?</div>
              <div className="text-xs text-white/70 mt-1">Contact us</div>
            </div>
          </div>
          
          {/* Action buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-in" style={{animationDelay: '0.6s'}}>
            <Link to="/" className="btn-cta inline-flex items-center gap-2 transition-transform hover:scale-105">
              <FaHome /> Go Home
            </Link>
            <Link to="/contact" className="btn btn-primary inline-flex items-center gap-2 transition-transform hover:scale-105">
              <FaQuestionCircle /> Contact Support
            </Link>
          </div>
        </div>
        
        {/* Floating particles animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-white/20 animate-float"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + i * 10}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${4 + i}s`
              }}
            />
          ))}
        </div>
      </section>
      
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
          opacity: 0;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(180deg); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </>
  )
}


