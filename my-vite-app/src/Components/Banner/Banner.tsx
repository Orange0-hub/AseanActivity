/**
 * ==========================================
 * BANNER COMPONENT
 * ==========================================
 * Sleek Dark Mode — Glassmorphism, dynamic neon gradients, floating orbs.
 */
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const slides = [
  {
    tag: 'Welcome',
    title: 'Myanmar',
    subtitle: 'The Golden Land',
    desc: 'A nation of ancient temples, golden pagodas, and 135 ethnic groups — one of Southeast Asia\'s most beautiful and culturally rich countries.',
    gradient: 'from-[#030712]/90 via-[#0f172a]/70 to-[#030712]/90',
    accent1: 'bg-cyan-500',
    accent2: 'bg-blue-600',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Bagan%2C_Burma.jpg/1280px-Bagan%2C_Burma.jpg'
  },
  {
    tag: 'Culture',
    title: 'Rich Culture',
    subtitle: 'Traditions That Live On',
    desc: 'From the spiritual glow of Shwedagon Pagoda to the graceful dance of Anyein performers, Myanmar\'s culture is deep, vibrant, and beautifully alive.',
    gradient: 'from-[#030712]/90 via-[#1e1b4b]/70 to-[#030712]/90',
    accent1: 'bg-purple-500',
    accent2: 'bg-pink-600',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Shwedagon_Pagoda_2017.jpg/1280px-Shwedagon_Pagoda_2017.jpg'
  },
  {
    tag: 'Food',
    title: 'Burmese Cuisine',
    subtitle: 'Flavors Unlike Any Other',
    desc: 'Mohinga for breakfast, Lahpet Thoke for lunch — Burmese food is bold, aromatic, and utterly unique, shaped by centuries of tradition.',
    gradient: 'from-[#030712]/90 via-[#0f172a]/70 to-[#030712]/90',
    accent1: 'bg-emerald-500',
    accent2: 'bg-teal-600',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Mohnga.jpg'
  },
  {
    tag: 'History',
    title: 'Ancient History',
    subtitle: 'Empires & Dynasties',
    desc: 'From the Bagan Empire in 849 AD to the Konbaung Dynasty and British colonial rule, Myanmar\'s history spans over a thousand years of resilience.',
    gradient: 'from-[#030712]/90 via-[#171717]/70 to-[#030712]/90',
    accent1: 'bg-amber-500',
    accent2: 'bg-orange-600',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Mandalay_Palace%2C_Myanmar.jpg/1280px-Mandalay_Palace%2C_Myanmar.jpg'
  },
  {
    tag: 'Nature',
    title: "Nature's Beauty",
    subtitle: 'Untouched Landscapes',
    desc: "Inle Lake's floating gardens, the misty hills of Shan State, and pristine beaches of the Mergui Archipelago — Myanmar's nature is breathtaking.",
    gradient: 'from-[#030712]/90 via-[#064e3b]/70 to-[#030712]/90',
    accent1: 'bg-lime-500',
    accent2: 'bg-emerald-600',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Inle_Lake_%28Myanmar%29.jpg/1280px-Inle_Lake_%28Myanmar%29.jpg'
  },
];

const Banner = () => {
  return (
    <section id="home" className="relative w-full h-[75vh] min-h-[600px] bg-[#030712] overflow-hidden">
      <Swiper
        modules={[Autoplay, Navigation, Pagination, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        navigation
        pagination={{ clickable: true }}
        loop
        className="w-full h-full"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            {/* Background Image - Natural Colors */}
            <div className="absolute inset-0 z-0 bg-black pointer-events-none">
              <img 
                src={slide.image} 
                alt={slide.title} 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=2000';
                }}
              />
            </div>

            {/* Simple neutral dark overlay for text readability */}
            <div className="absolute inset-0 bg-black/40 bg-gradient-to-t from-black/80 via-transparent to-black/30 z-10 pointer-events-none" />

            {/* Content WITHOUT Frosted Glass Panel */}
            <div className="absolute inset-0 z-20 flex items-center pt-16 pointer-events-none">
              <div className="max-w-6xl mx-auto px-6 w-full flex">
                <div className="max-w-2xl relative z-10 group pointer-events-auto">
                  
                  <span className={`inline-block text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6 border border-white/20 bg-white/10 text-white shadow-lg backdrop-blur-sm`}>
                    {slide.tag}
                  </span>
                  
                  <h1
                    className="text-5xl md:text-7xl font-black leading-tight mb-4 text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-300 drop-shadow-sm"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {slide.title}
                  </h1>
                  
                  <p className="text-xl md:text-2xl font-medium mb-6 text-cyan-400 drop-shadow-md">
                    {slide.subtitle}
                  </p>
                  
                  <p className="text-slate-200 text-base md:text-lg leading-relaxed mb-10 max-w-xl drop-shadow-md font-medium">
                    {slide.desc}
                  </p>
                  
                  <a
                    href="#about"
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-white text-sm md:text-base transition-all duration-300 hover:scale-105 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 shadow-[0_0_20px_rgba(6,182,212,0.3)] border border-transparent"
                  >
                    Explore Myanmar
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

    </section>
  );
};

export default Banner;
