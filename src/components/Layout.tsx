import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Features', path: '/features' },
    { name: 'Specifications', path: '/specifications' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Legacy', path: '/legacy' },
  ];

  return (
    <div className="min-h-screen text-zinc-50 font-sans selection:bg-emerald-500 selection:text-zinc-950 flex flex-col relative">
      {/* Skeuomorphic Background */}
      <div className="fixed inset-0 z-[-2] carbon-fiber"></div>
      <div className="fixed inset-0 z-[-1] bg-zinc-950/70"></div>

      {/* Navbar */}
      <nav className="fixed top-2 left-4 right-4 z-50 glass-panel rounded-2xl border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 brushed-metal rounded-full flex items-center justify-center shadow-[inset_0_0_10px_rgba(0,0,0,0.8)] border-2 border-zinc-700 group-hover:border-emerald-500/50 transition-colors">
                <span className="font-black led-text text-xl italic">K</span>
              </div>
              <span className="font-black text-xl tracking-tighter uppercase italic drop-shadow-md">
                Kawasaki <span className="text-zinc-400 font-medium">Ninja H2R</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-bold tracking-wide uppercase transition-all hover:text-emerald-400 hover:drop-shadow-[0_0_8px_rgba(16,185,129,0.5)] ${
                    location.pathname === link.path ? 'text-emerald-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'text-zinc-400'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <button className="physical-button text-zinc-50 px-6 py-2 rounded-md font-black uppercase tracking-wider text-sm flex items-center gap-2">
                <span className="led-indicator animate-pulse"></span>
                IGNITION
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-zinc-400 hover:text-zinc-50 transition-colors brushed-metal rounded-lg border border-zinc-700"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 glass-panel pt-24"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-2xl font-black uppercase italic tracking-tighter ${
                    location.pathname === link.path ? 'led-text' : 'text-zinc-50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <button className="mt-8 physical-button text-zinc-50 py-4 rounded-md font-black uppercase tracking-wider text-lg flex items-center justify-center gap-3">
                <span className="led-indicator animate-pulse"></span>
                IGNITION
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow pt-24">
        {children}
      </main>

      {/* Footer */}
      <footer className="relative mt-20 border-t border-white/10 bg-zinc-950 overflow-hidden">
        {/* Premium Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[200px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none"></div>
        
        {/* Carbon Fiber Texture Overlay */}
        <div className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8">
            {/* Brand Column */}
            <div className="md:col-span-12 lg:col-span-4">
              <Link to="/" className="flex items-center gap-4 mb-6 group inline-flex">
                <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center shadow-[inset_0_0_20px_rgba(0,0,0,1)] border border-zinc-800 group-hover:border-emerald-500/30 transition-all duration-500 relative">
                  <div className="absolute inset-0 rounded-full bg-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md"></div>
                  <span className="font-black text-emerald-500 text-xl italic drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]">K</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-black text-2xl tracking-tighter uppercase italic text-zinc-100 leading-none">
                    Kawasaki
                  </span>
                  <span className="text-emerald-500 font-bold tracking-[0.2em] text-xs uppercase mt-1">
                    Ninja H2R
                  </span>
                </div>
              </Link>
              <p className="text-zinc-400 text-sm leading-relaxed max-w-md font-medium">
                The Kawasaki Ninja H2R is a closed-course riding use only model and is not manufactured for use on public roads, streets or highways. Experience the pinnacle of engineering.
              </p>
            </div>

            {/* Links Columns */}
            <div className="md:col-span-4 lg:col-span-2 lg:col-start-6">
              <h4 className="font-mono font-bold uppercase tracking-widest mb-6 text-xs text-zinc-500">Explore</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-zinc-300 hover:text-emerald-400 text-sm transition-colors flex items-center group">
                      <span className="w-0 group-hover:w-2 h-[1px] bg-emerald-500 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 lg:col-span-2">
              <h4 className="font-mono font-bold uppercase tracking-widest mb-6 text-xs text-zinc-500">System</h4>
              <ul className="space-y-3">
                {['Diagnostics', 'Telemetry', 'Manuals', 'Support'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-zinc-300 hover:text-emerald-400 text-sm transition-colors flex items-center group">
                      <span className="w-1.5 h-1.5 rounded-full border border-zinc-600 group-hover:border-emerald-500 group-hover:bg-emerald-500 mr-3 transition-colors"></span>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter / CTA */}
            <div className="md:col-span-4 lg:col-span-3">
              <h4 className="font-mono font-bold uppercase tracking-widest mb-6 text-xs text-zinc-500">Stay Updated</h4>
              <p className="text-zinc-400 text-xs mb-4 leading-relaxed">
                Receive exclusive telemetry updates and engineering insights directly to your terminal.
              </p>
              <form className="relative group" onSubmit={(e) => e.preventDefault()}>
                <div className="absolute inset-0 bg-emerald-500/20 blur-md rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative flex items-center bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden focus-within:border-emerald-500/50 transition-colors">
                  <input 
                    type="email" 
                    placeholder="Enter designation..." 
                    className="w-full bg-transparent text-sm text-zinc-100 px-4 py-3 outline-none placeholder:text-zinc-600 font-mono"
                  />
                  <button type="submit" className="px-4 py-3 text-zinc-400 hover:text-emerald-400 transition-colors" aria-label="Subscribe">
                    <ChevronRight size={18} />
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-zinc-500 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              SYS.VER 2.0.26 // SECURE CONNECTION
            </div>
            <div className="text-zinc-600 text-xs font-mono tracking-wider">
              &copy; {new Date().getFullYear()} KAWASAKI MOTORS CORP. ALL RIGHTS RESERVED.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
