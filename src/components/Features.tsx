import { Scissors, Sparkles, Gem, ShoppingBag } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const features = [
  {
    icon: Scissors,
    title: 'Custom-Fit Costumes',
    description:
      'Tailored perfectly for your performance needs. Every stitch is crafted with precision to ensure comfort, movement, and a flawless stage presence.',
    accent: '#F20F13',
  },
  {
    icon: Sparkles,
    title: 'Premium Silk Blends',
    description:
      'Rich, vibrant fabrics with long-lasting quality. Our silk blends hold color beautifully under stage lighting while remaining breathable and soft.',
    accent: '#B39E9E',
  },
  {
    icon: Gem,
    title: 'Temple Jewelry Sets',
    description:
      'Authentic temple jewelry designs for a complete traditional look. From maang tikka to haaram, every piece is handcrafted to complement your costume.',
    accent: '#F20F13',
  },
  {
    icon: ShoppingBag,
    title: 'Pre-Stitched Ready Wear',
    description:
      'Save time with our easy-to-wear pre-stitched outfits. Perfect for students and performers who need a polished look without the wait.',
    accent: '#B39E9E',
  },
];

export default function Features() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="services"
      ref={ref as React.RefObject<HTMLElement>}
      className={`py-20 sm:py-28 bg-white section-hidden ${isVisible ? 'section-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[#F20F13] text-sm font-sans font-semibold tracking-[0.25em] uppercase mb-3">
            Our Services
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-5">
            Crafted for the Stage,{' '}
            <span className="text-[#F20F13]">Made for You</span>
          </h2>
          <p className="text-gray-500 font-sans text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Every piece we create carries the essence of classical tradition
            and modern craftsmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group relative bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-400 hover:-translate-y-2 cursor-default"
                style={{
                  transitionDelay: `${i * 80}ms`,
                }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${feature.accent}15` }}
                >
                  <Icon
                    size={26}
                    style={{ color: feature.accent }}
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="font-serif text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-500 font-sans text-sm leading-relaxed">
                  {feature.description}
                </p>
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  style={{ backgroundColor: feature.accent }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
