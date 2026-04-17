import { MessageSquare, Ruler, Package } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const steps = [
  {
    icon: MessageSquare,
    number: '01',
    title: 'Share Your Style',
    description:
      'Choose your costume style from our collection or share your own design requirements. We love working with your vision.',
  },
  {
    icon: Ruler,
    number: '02',
    title: 'Perfect Customization',
    description:
      'Our expert artisans create a customized design tailored to your measurements, ensuring a fit made for your body and performance.',
  },
  {
    icon: Package,
    number: '03',
    title: 'Receive & Perform',
    description:
      'Your complete dance look arrives at your doorstep, ready to wear on stage. Unbox, dress up, and shine.',
  },
];

export default function HowItWorks() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="how-it-works"
      ref={ref as React.RefObject<HTMLElement>}
      className={`py-20 sm:py-28 section-hidden ${isVisible ? 'section-visible' : ''}`}
      style={{
        background: 'linear-gradient(135deg, #fff5f5 0%, #fff 50%, #faf7f6 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[#F20F13] text-sm font-sans font-semibold tracking-[0.25em] uppercase mb-3">
            How It Works
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-5">
            Your Look, <span className="text-[#F20F13]">Three Simple Steps</span>
          </h2>
          <p className="text-gray-500 font-sans text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            From idea to stage-ready performance wear — we make it effortless.
          </p>
        </div>

        <div className="relative">
          <div
            className="hidden lg:block absolute top-16 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-0.5"
            style={{
              background:
                'linear-gradient(90deg, #F20F13 0%, #B39E9E 50%, #F20F13 100%)',
              opacity: 0.3,
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="flex flex-col items-center text-center group"
                  style={{ transitionDelay: `${i * 150}ms` }}
                >
                  <div className="relative mb-8">
                    <div className="w-32 h-32 rounded-full bg-white shadow-lg border-2 border-[#F20F13]/20 flex items-center justify-center group-hover:border-[#F20F13] transition-colors duration-300">
                      <div className="w-20 h-20 rounded-full bg-[#F20F13]/8 flex items-center justify-center">
                        <Icon
                          size={36}
                          className="text-[#F20F13]"
                          strokeWidth={1.5}
                        />
                      </div>
                    </div>
                    <span
                      className="absolute -top-2 -right-2 w-9 h-9 rounded-full bg-[#F20F13] text-white text-sm font-bold font-sans flex items-center justify-center shadow-md"
                    >
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 font-sans text-base leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center mt-14">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#F20F13] text-white font-semibold text-base rounded-full hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-red-200 hover:-translate-y-0.5"
          >
            Start Your Order
          </a>
        </div>
      </div>
    </section>
  );
}
