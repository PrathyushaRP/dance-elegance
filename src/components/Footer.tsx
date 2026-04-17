import { Instagram, Youtube, Facebook, Heart } from 'lucide-react';

const footerLinks = {
  Explore: [
    { label: 'Costumes', href: '#services' },
    { label: 'Jewelry', href: '#services' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Gallery', href: '#gallery' },
  ],
  Company: [
    { label: 'About Us', href: '#' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ],
};

const socials = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
  { icon: Facebook, label: 'Facebook', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0f0303] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-white/10">
          <div className="lg:col-span-2">
            <div className="mb-5">
              <h3 className="font-serif text-2xl font-bold text-white mb-1">
                NrityaAlankara
              </h3>
              <p className="text-[#B39E9E] text-sm tracking-widest font-sans uppercase">
                Where Dance Meets Divine Adornment
              </p>
            </div>
            <p className="text-white/50 font-sans text-sm leading-relaxed max-w-sm mb-6">
              Crafting premium classical dance costumes and authentic temple
              jewelry for performers who demand elegance and quality on stage.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F20F13] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-serif text-base font-semibold text-white mb-5">
                {category}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/50 hover:text-[#F20F13] text-sm font-sans transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/40 text-xs font-sans">
          <p>© 2026 NrityaAlankara. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart size={12} className="text-[#F20F13] fill-[#F20F13]" /> for classical dancers across India
          </p>
        </div>
      </div>
    </footer>
  );
}
