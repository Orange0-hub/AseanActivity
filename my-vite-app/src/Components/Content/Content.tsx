/**
 * ==========================================
 * CONTENT COMPONENT
 * ==========================================
 * Sleek Dark Mode — Dark backgrounds, neon accents, and mesh gradients.
 */
import Card from '../Card/Card';

const cultureCards = [
  {
    tag: 'Religion',
    title: 'Theravada Buddhism',
    description: "Over 90% of Myanmar follows Theravada Buddhism. Monks in saffron robes, golden pagodas, and daily offerings define everyday life across the country.",
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Burmese_monks.jpg'
  },
  {
    tag: 'Performing Arts',
    title: 'Anyein Dance & Theatre',
    description: "Traditional Anyein comedy-dance and Nat Kadaw spirit-medium rituals are beloved folk traditions that mix humor, spirituality, and music.",
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/e4/Eternal_Rose_Anyient.jpg'
  },
  {
    tag: 'Traditional Dress',
    title: 'Longyi & Thanaka',
    description: "Men and women both wear the colorful longyi wrap skirt. Women apply thanaka — a fragrant paste from sandalwood bark — on their cheeks as a natural cosmetic.",
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/46/Thanaka_girls.JPG'
  },
  {
    tag: 'Festivals',
    title: 'Thingyan Water Festival',
    description: "Every April, Myanmar erupts in the joyful Thingyan Water Festival — a 4-day New Year celebration where everyone takes to the streets to splash water on each other.",
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Thingyan_water_festival.jpg'
  },
  {
    tag: 'Heritage',
    title: "Bagan's 3,000 Temples",
    description: "The Bagan plain holds over 3,000 ancient Buddhist pagodas and temples built between the 9th and 13th centuries — a UNESCO World Heritage Site.",
    image: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Bagan%2C_Burma.jpg'
  },
  {
    tag: 'Music',
    title: 'Hsaing Waing Music',
    description: "Traditional Myanmar music features circular drum sets, gong circles, and bamboo xylophones played together in the iconic Hsaing Waing ensemble.",
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Burmese_singers_at_Naypyidaw_state_luncheon.jpg'
  },
];

const foodCards = [
  {
    tag: 'National Dish',
    title: 'Mohinga',
    description: "Myanmar's beloved national dish — a warm fish broth soup with rice noodles, crispy fritters, and aromatic herbs. Eaten for breakfast across the whole country.",
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Mohnga.jpg'
  },
  {
    tag: 'Salad',
    title: 'Lahpet Thoke (Tea Leaf Salad)',
    description: "Fermented tea leaves tossed with fried garlic, sesame seeds, peanuts, dried shrimp, and tomatoes. A uniquely Burmese dish found nowhere else in the world.",
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Lahpet_thoke_1.jpg'
  },
  {
    tag: 'Noodles',
    title: 'Ohn No Khao Swe',
    description: "A rich coconut milk chicken noodle soup spiced with turmeric and chili. One of the most comforting and popular dishes in Burmese home cooking.",
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/10/Ohn_no_khao_swe.jpg'
  },
  {
    tag: 'Street Food',
    title: 'Mont Lin Ma Yar',
    description: "Small savory and sweet rice flour cakes cooked in a dimpled iron pan and sold on street corners — a favorite quick snack enjoyed by children and adults alike.",
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/13/Mont_lin_ma_yar.jpg'
  },
  {
    tag: 'Drink',
    title: 'Laphet Yay (Milk Tea)',
    description: "Strong black tea brewed with sweet condensed milk, served in tea houses throughout Myanmar. Tea house culture is a central part of everyday social life.",
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/5a/Burmese_tea.jpg'
  },
  {
    tag: 'Everyday Meal',
    title: 'Rice & Curries',
    description: "A typical Burmese meal is a spread of 5 to 10 small dishes — curries, soups, and pickled salads — arranged around a big pot of fluffy steamed rice.",
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/f0/Burmese_meal_in_Mandalay.jpg'
  },
];

const historyCards = [
  {
    tag: '849 AD',
    title: 'The Bagan Empire',
    description: "King Anawrahta unites Burma and founds the Bagan Empire in 1044 AD — the first unified Burmese kingdom, which adopts Theravada Buddhism as the state religion.",
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/23/Bagan_Myanmar_Temples.jpg'
  },
  {
    tag: '1287 AD',
    title: 'Fall of Bagan',
    description: "Kublai Khan's Mongol forces invade and destroy Bagan, ending the empire. Myanmar splinters into smaller kingdoms for the next few centuries.",
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/4c/Bagan_ruins.jpg'
  },
  {
    tag: '1752 AD',
    title: 'Konbaung Dynasty',
    description: "King Alaungpaya founds the Konbaung Dynasty — the last Burmese royal dynasty. At its peak it rules parts of Thailand, Laos, and southern China.",
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/61/Mandalay_Palace%2C_Myanmar.jpg'
  },
  {
    tag: '1824–1885',
    title: 'British Colonial Rule',
    description: "After three Anglo-Burmese Wars, Britain annexes all of Burma by 1885. King Thibaw is exiled and Burma becomes a province of British India.",
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/Strand_Hotel%2C_Yangon.jpg'
  },
  {
    tag: '1948',
    title: 'Independence',
    description: "Burma gains independence from Britain on January 4, 1948. General Aung San — the father of the nation — was assassinated just months before he could see it.",
    image: 'https://upload.wikimedia.org/wikipedia/commons/8/8c/Flag_of_Myanmar.svg'
  },
  {
    tag: 'Present',
    title: 'Myanmar Today',
    description: "Myanmar is a country of over 54 million people with 135 ethnic groups, rich natural resources, and a spirit of resilience that continues to define its identity.",
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/Inle_Lake_%28Myanmar%29.jpg'
  },
];

const SectionHeading = ({ tag, title, subtitle }: { tag: string; title: string; subtitle: string }) => (
  <div className="text-center mb-16 relative">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none" />
    <span className="inline-block text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyan-400 mb-6 relative z-10 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
      {tag}
    </span>
    <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 mb-5 relative z-10 tracking-tight"
      style={{ fontFamily: "'Outfit', sans-serif" }}>
      {title}
    </h2>
    <p className="text-slate-400 max-w-xl mx-auto text-lg relative z-10">{subtitle}</p>
  </div>
);

const Content = () => {
  return (
    <main className="bg-[#030712] text-slate-50 relative overflow-hidden">
      
      {/* Background Mesh Gradient */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-40">
        <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[20%] left-[10%] w-[600px] h-[600px] bg-cyan-600/20 rounded-full blur-[150px] mix-blend-screen" />
      </div>

      {/* ── About Myanmar ── */}
      <section id="about" className="py-32 px-6 relative z-10 border-b border-white/5 bg-gradient-to-b from-[#030712] to-[#0f172a]/50">
        <div className="max-w-5xl mx-auto text-center relative">
          <span className="text-xs font-bold tracking-widest uppercase text-cyan-400 mb-5 block">About</span>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight"
            style={{ fontFamily: "'Outfit', sans-serif" }}>
            Myanmar — <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">The Golden Land</span>
          </h2>
          <p className="text-slate-300 text-xl leading-relaxed max-w-3xl mx-auto mb-16 font-light">
            Myanmar is a Southeast Asian country bordering China, Thailand, India, Bangladesh, and Laos.
            With over 54 million people and 135 officially recognized ethnic groups, it is one of the most
            culturally diverse nations in the world — known for its golden pagodas, warm people, and ancient heritage.
          </p>

          {/* Quick stats with Glassmorphism */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { num: '54M', label: 'Population' },
              { num: '135', label: 'Ethnic Groups' },
              { num: '676K km²', label: 'Land Area' },
              { num: '4,500+', label: 'Pagodas' },
            ].map((stat) => (
              <div key={stat.label}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-cyan-500/50 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300 group shadow-lg">
                <p className="text-4xl font-black text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-blue-500 transition-all">
                  {stat.num}
                </p>
                <p className="text-slate-400 text-xs tracking-widest uppercase font-semibold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Culture ── */}
      <section id="culture" className="py-32 px-6 relative z-10 border-b border-white/5">
        <div className="max-w-6xl mx-auto relative z-10">
          <SectionHeading
            tag="Culture"
            title="Culture & Traditions"
            subtitle="A living civilization with ancient rituals, vibrant festivals, and timeless art forms passed down through generations."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cultureCards.map((card, i) => <Card key={i} {...card} />)}
          </div>
        </div>
      </section>

      {/* ── Food ── */}
      <section id="food" className="py-32 px-6 relative z-10 border-b border-white/5 bg-[#0f172a]/30">
        <div className="max-w-6xl mx-auto relative z-10">
          <SectionHeading
            tag="Food"
            title="Flavors of Burma"
            subtitle="Burmese cuisine is bold, aromatic, and completely unique — built on fresh herbs, fermented pastes, and the love of rice."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {foodCards.map((card, i) => <Card key={i} {...card} />)}
          </div>
        </div>
      </section>

      {/* ── History ── */}
      <section id="history" className="py-32 px-6 relative z-10 border-b border-white/5">
        <div className="max-w-6xl mx-auto relative z-10">
          <SectionHeading
            tag="History"
            title="Myanmar Through the Ages"
            subtitle="From the Bagan Empire to independence — over a thousand years of kingdoms, dynasties, and resilience."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {historyCards.map((card, i) => <Card key={i} {...card} />)}
          </div>
        </div>
      </section>

    </main>
  );
};

export default Content;
