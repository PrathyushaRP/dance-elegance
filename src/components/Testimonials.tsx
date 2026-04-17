import { Star, Quote } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const testimonials = [
  {
    text: "Got so many compliments on my costume! Perfect fit and amazing quality. Every detail was crafted beautifully. I felt so confident on stage.",
    author: 'Ananya Krishnan',
    role: 'Dance Student, Bharatanatyam',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=1',
  },
  {
    text: "Beautiful designs and very comfortable to perform in. The Kuchipudi costume draped perfectly and the jewelry matched wonderfully. Highly recommend!",
    author: 'Priya Venkatesh',
    role: 'Kuchipudi Performer',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=1',
  },
  {
    text: "Best place for a complete dance look! We ordered for our entire academy and every single student looked spectacular. Delivered on time too!",
    author: 'Meena Sundaram',
    role: 'Director, Sundaram Dance Academy',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/3746314/pexels-photo-3746314.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=1',
  },
];

export default function Testimonials() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="testimonials"
      ref={ref as React.RefObject<HTMLElement>}
      className={`py-20 sm:py-28 section-hidden ${isVisible ? 'section-visible' : ''}`}
      style={{
        background:
          'linear-gradient(180deg, #fff 0%, #fdf8f8 40%, #fff5f5 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[#F20F13] text-sm font-sans font-semibold tracking-[0.25em] uppercase mb-3">
            Testimonials
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Stories from the{' '}
            <span className="text-[#F20F13]">Stage</span>
          </h2>
          <p className="text-gray-500 font-sans text-base sm:text-lg max-w-xl mx-auto">
            Hear from dancers who found their perfect look with NrityaAlankara.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.author}
              className="relative bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300 border border-[#B39E9E]/20 flex flex-col"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <Quote
                size={36}
                className="text-[#F20F13]/20 mb-4"
                strokeWidth={1}
              />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    size={16}
                    className="text-amber-400 fill-amber-400"
                  />
                ))}
              </div>
              <p className="text-gray-600 font-sans text-[15px] leading-relaxed flex-1 mb-6">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-[#B39E9E]/20">
                <img
                  src={t.avatar}
                  alt={t.author}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#F20F13]/20"
                />
                <div>
                  <p className="font-serif font-semibold text-gray-900 text-base">
                    {t.author}
                  </p>
                  <p className="text-[#B39E9E] text-xs font-sans">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
