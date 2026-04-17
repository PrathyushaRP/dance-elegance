import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const faqs = [
  {
    question: 'Do you offer custom stitching?',
    answer:
      'Yes! We provide fully customized costumes based on your measurements. Simply share your details and design preferences, and our expert tailors will craft a costume that fits you perfectly.',
  },
  {
    question: 'Do you sell complete sets (costume + jewelry)?',
    answer:
      'Absolutely. We offer complete dance packages that include matching costume and temple jewelry sets. This ensures a cohesive, polished look for your performance. Contact us to explore bundled pricing.',
  },
  {
    question: 'How long does delivery take?',
    answer:
      'Delivery typically takes 5–10 business days depending on the level of customization required. Pre-stitched ready-wear items can be dispatched sooner, usually within 2–3 days of order confirmation.',
  },
  {
    question: 'Do you ship across India?',
    answer:
      'Yes, we deliver nationwide across India. We use reliable courier services to ensure your costume arrives safely and on time, regardless of your location.',
  },
  {
    question: 'Can I request alterations after receiving the costume?',
    answer:
      'We take great care in ensuring accurate measurements before dispatch. If minor adjustments are needed, please contact us within 3 days of delivery and we will guide you through the alteration process.',
  },
  {
    question: 'What classical dance styles do you cater to?',
    answer:
      'We create costumes for Bharatanatyam, Kuchipudi, Mohiniyattam, Odissi, Kathak, and more. Our artisans are well-versed in the specific requirements of each classical dance form.',
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
        open
          ? 'border-[#F20F13]/40 shadow-md bg-white'
          : 'border-gray-100 bg-white hover:border-[#B39E9E]/40'
      }`}
    >
      <button
        className="w-full flex items-center justify-between px-6 py-5 text-left group"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-serif font-semibold text-gray-900 text-base sm:text-lg pr-4 group-hover:text-[#F20F13] transition-colors">
          {question}
        </span>
        <span
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
            open
              ? 'bg-[#F20F13] text-white rotate-180'
              : 'bg-gray-100 text-gray-500 group-hover:bg-[#F20F13]/10 group-hover:text-[#F20F13]'
          }`}
        >
          <ChevronDown size={18} />
        </span>
      </button>
      <div
        className={`transition-all duration-300 ease-in-out ${
          open ? 'max-h-56 opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden`}
      >
        <p className="px-6 pb-5 text-gray-500 font-sans text-[15px] leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="faq"
      ref={ref as React.RefObject<HTMLElement>}
      className={`py-20 sm:py-28 bg-white section-hidden ${isVisible ? 'section-visible' : ''}`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-[#F20F13] text-sm font-sans font-semibold tracking-[0.25em] uppercase mb-3">
            FAQs
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked{' '}
            <span className="text-[#F20F13]">Questions</span>
          </h2>
          <p className="text-gray-500 font-sans text-base sm:text-lg max-w-lg mx-auto">
            Everything you need to know before placing your order.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq) => (
            <FAQItem key={faq.question} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
