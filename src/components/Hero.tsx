export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/hero-background.png"
          alt="Classical dancer in performance costume"
          className="w-full h-full object-cover object-center animate-hero-zoom"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(242,15,19,0.82) 0%, rgba(26,10,10,0.72) 50%, rgba(0,0,0,0.6) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <p
          className="animate-fade-in-up opacity-0 animate-delay-100 text-[#B39E9E] text-sm sm:text-base font-sans tracking-[0.3em] uppercase mb-4 font-medium"
          style={{ animationFillMode: 'forwards' }}
        >
          Premium Classical Dance Brand
        </p>
        <h1
          className="animate-fade-in-up opacity-0 animate-delay-200 font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.15] mb-6"
          style={{ animationFillMode: 'forwards' }}
        >
          Complete Your Dance Look{' '}
          <em className="italic text-[#f9a8a9] not-italic">with Elegance</em>
        </h1>
        <p
          className="animate-fade-in-up opacity-0 animate-delay-300 text-white/80 text-base sm:text-lg md:text-xl font-sans font-light max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ animationFillMode: 'forwards' }}
        >
          Premium costumes and temple jewelry designed for confident stage
          performances — crafted with love, worn with pride.
        </p>
        <div
          className="animate-fade-in-up opacity-0 animate-delay-400 flex flex-col sm:flex-row gap-4 justify-center items-center"
          style={{ animationFillMode: 'forwards' }}
        >
          <a
            href="#contact"
            className="px-8 py-4 bg-[#F20F13] text-white font-semibold text-base rounded-full hover:bg-red-700 transition-all duration-300 shadow-2xl hover:shadow-red-900/40 hover:-translate-y-0.5"
          >
            Shop Now / DM to Order
          </a>
          <a
            href="#gallery"
            className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold text-base rounded-full hover:bg-white/20 transition-all duration-300"
          >
            View Collection
          </a>
        </div>

        <div
          className="animate-fade-in-up opacity-0 animate-delay-600 mt-16 flex flex-wrap justify-center gap-8 text-white/70"
          style={{ animationFillMode: 'forwards' }}
        >
          {[
            { value: '500+', label: 'Happy Dancers' },
            { value: '1000+', label: 'Costumes Crafted' },
            { value: '50+', label: 'Dance Academies' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-serif text-2xl sm:text-3xl font-bold text-white">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm tracking-wide mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center p-1.5">
          <div className="w-1 h-2.5 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}
