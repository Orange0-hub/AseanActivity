/**
 * ==========================================
 * CARD COMPONENT
 * ==========================================
 * Sleek Dark Mode — Glassmorphism, translucent backgrounds, neon glows.
 */

interface CardProps {
  title: string;
  description: string;
  tag: string;
  image?: string;
}

const Card = ({ title, description, tag, image }: CardProps) => {
  return (
    <div className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden flex flex-col hover:-translate-y-2 hover:border-cyan-500/50 hover:bg-white/10 hover:shadow-[0_10px_40px_rgba(6,182,212,0.15)] transition-all duration-300 relative">
      {/* Decorative top border line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
      
      {/* Card Image */}
      {image && (
        <div className="w-full h-48 overflow-hidden relative bg-[#030712]">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent" />
          
          <span className="absolute top-3 left-3 text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full text-white bg-black/40 backdrop-blur-md border border-white/20 shadow-md">
            {tag}
          </span>
        </div>
      )}
      
      <div className="p-6 flex flex-col flex-1 relative z-10">
        {!image && (
          <span className="text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full text-cyan-300 bg-cyan-950/50 border border-cyan-800/50 mb-3 inline-block shadow-sm w-max">
            {tag}
          </span>
        )}
        <h3 className="text-white font-bold text-xl leading-snug mb-3 group-hover:text-cyan-400 transition-colors"
          style={{ fontFamily: "'Outfit', sans-serif" }}>
          {title}
        </h3>
        
        <p className="text-slate-400 text-sm leading-relaxed mt-auto">
          {description}
        </p>
      </div>
    </div>
  );
};

export default Card;
