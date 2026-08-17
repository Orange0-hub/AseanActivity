/**
 * ==========================================
 * FOOTER COMPONENT
 * ==========================================
 * Sleek Dark Mode — Glassmorphism base with neon highlights.
 */
import myanmarImg from '../../assets/myanmar.jpeg';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#030712] border-t border-white/10 relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-32 bg-cyan-600/10 blur-[100px] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <img src={myanmarImg} alt="Myanmar"
              className="w-12 h-12 rounded-full object-cover ring-2 ring-white/20 shadow-[0_0_15px_rgba(34,211,238,0.2)]" />
            <div>
              <p className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 font-bold text-xl"
                style={{ fontFamily: "'Outfit', sans-serif" }}>
                Myanmar
              </p>
              <p className="text-slate-500 text-xs tracking-widest uppercase mt-0.5 font-semibold">The Golden Land</p>
            </div>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
            Discover the culture, food, and history of Myanmar — one of Southeast Asia's most beautiful and historically rich nations.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6 border-b border-white/10 pb-2 inline-block">
            Explore
          </h4>
          <ul className="space-y-4">
            {[
              ['#home',    'Home'],
              ['#about',   'About Myanmar'],
              ['#culture', 'Culture'],
              ['#food',    'Food'],
              ['#history', 'History'],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={href}
                  className="text-slate-400 hover:text-cyan-400 text-sm transition-colors duration-300 flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500/50 transition-colors" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Facts */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6 border-b border-white/10 pb-2 inline-block">
            Quick Facts
          </h4>
          <ul className="space-y-4">
            {[
              ['Capital',      'Naypyidaw'],
              ['Largest City', 'Yangon'],
              ['Language',     'Burmese'],
              ['Currency',     'Kyat (MMK)'],
              ['Religion',     'Buddhism (88%)'],
              ['Independence', 'Jan 4, 1948'],
            ].map(([label, value]) => (
              <li key={label} className="flex justify-between text-sm border-b border-white/5 pb-2">
                <span className="text-slate-500">{label}</span>
                <span className="text-slate-300 font-medium">{value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 bg-[#0f172a]/20 backdrop-blur-md py-6 px-6 text-center relative z-10">
        <p className="text-slate-500 text-sm font-medium">
          © {year} Myanmar — The Golden Land. Made with <span className="text-cyan-500">❤</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
