import { useState, FormEvent } from 'react';
import { Send, CheckCircle, MessageCircle, Phone } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { error: dbError } = await supabase
      .from('contact_messages')
      .insert([{ name: form.name, email: form.email, message: form.message }]);

    setLoading(false);

    if (dbError) {
      setError('Something went wrong. Please try again or DM us directly.');
    } else {
      setSuccess(true);
      setForm({ name: '', email: '', message: '' });
    }
  };

  return (
    <section
      id="contact"
      ref={ref as React.RefObject<HTMLElement>}
      className={`py-20 sm:py-28 section-hidden ${isVisible ? 'section-visible' : ''}`}
      style={{
        background:
          'linear-gradient(135deg, #1a0505 0%, #2d0808 50%, #1a0505 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-[#B39E9E] text-sm font-sans font-semibold tracking-[0.25em] uppercase mb-4">
              Get In Touch
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Ready to Shine{' '}
              <span className="text-[#F20F13]">on Stage?</span>
            </h2>
            <p className="text-white/60 font-sans text-base sm:text-lg leading-relaxed mb-10">
              Get your perfect dance costume today. Fill out the form and we
              will reach out within 24 hours to help you create your dream look.
            </p>

            <div className="flex flex-col gap-5">
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl px-6 py-4 transition-colors duration-200 group"
              >
                <div className="w-12 h-12 rounded-full bg-[#25D366]/15 flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={22} className="text-[#25D366]" />
                </div>
                <div>
                  <p className="text-white font-semibold font-sans text-sm">
                    WhatsApp / DM
                  </p>
                  <p className="text-white/50 text-xs font-sans">
                    Chat with us directly for quick queries
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl px-6 py-4">
                <div className="w-12 h-12 rounded-full bg-[#F20F13]/15 flex items-center justify-center flex-shrink-0">
                  <Phone size={22} className="text-[#F20F13]" />
                </div>
                <div>
                  <p className="text-white font-semibold font-sans text-sm">
                    Call / DM to Order
                  </p>
                  <p className="text-white/50 text-xs font-sans">
                    Available Mon–Sat, 10am – 7pm IST
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl">
            {success ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <CheckCircle
                  size={60}
                  className="text-[#F20F13] mb-5"
                  strokeWidth={1.5}
                />
                <h3 className="font-serif text-2xl font-bold text-gray-900 mb-3">
                  Message Sent!
                </h3>
                <p className="text-gray-500 font-sans text-base leading-relaxed mb-6">
                  Thank you for reaching out. We will get back to you within 24
                  hours to discuss your perfect dance look.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="px-6 py-3 border-2 border-[#F20F13] text-[#F20F13] font-semibold rounded-full hover:bg-[#F20F13] hover:text-white transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-serif text-2xl font-bold text-gray-900 mb-1">
                  Send a Message
                </h3>
                <p className="text-[#B39E9E] text-sm font-sans mb-7">
                  Tell us about your requirements
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 font-sans mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-400 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[#F20F13]/30 focus:border-[#F20F13] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 font-sans mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-400 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[#F20F13]/30 focus:border-[#F20F13] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 font-sans mb-1.5">
                      Message / Order Details
                    </label>
                    <textarea
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us your dance style, size, and any specific requirements..."
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-400 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[#F20F13]/30 focus:border-[#F20F13] transition-colors resize-none"
                    />
                  </div>
                  {error && (
                    <p className="text-red-500 text-sm font-sans">{error}</p>
                  )}
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center justify-center gap-2 w-full py-4 bg-[#F20F13] text-white font-semibold text-base rounded-xl hover:bg-red-700 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg hover:shadow-red-200"
                  >
                    {loading ? (
                      <span className="inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send size={18} />
                        Send Message / Order Now
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
