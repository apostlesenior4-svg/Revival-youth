import { Heart, Facebook, Instagram, Youtube, Phone, Mail, MapPin } from 'lucide-react';

const quickLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Ministries', href: '#ministries' },
  { label: 'Events', href: '#events' },
  { label: 'Sermons', href: '#sermons' },
  { label: 'Contact', href: '#contact' },
];

const serviceTimes = [
  { day: 'Sunday', time: '9:00 AM & 11:00 AM' },
  { day: 'Wednesday', time: '6:00 PM (Prayer)' },
  { day: 'Friday', time: '6:00 PM (Youth)' },
];

export default function Footer() {
  const handleNav = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-gold-500 flex items-center justify-center">
                <Heart className="w-6 h-6 text-navy-800" fill="currentColor" />
              </div>
              <div className="leading-tight">
                <div className="font-serif text-lg font-bold">
                  Revival <span className="text-gold-400">Youth</span>
                </div>
                <div className="text-[10px] tracking-[3px] text-navy-200 font-semibold uppercase">
                  International
                </div>
              </div>
            </div>
            <p className="text-navy-200 text-sm leading-relaxed mb-6">
              A Christ-centered family in Dei-Dei, Abuja — raising a generation on fire for God,
              grounded in His Word, and empowered to transform their world.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-gold-500 flex items-center justify-center transition-all duration-300 group"
                >
                  <Icon className="w-5 h-5 text-white group-hover:text-navy-800 transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-base font-bold mb-5 text-gold-400">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
                    className="text-navy-200 text-sm hover:text-gold-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Times */}
          <div>
            <h4 className="font-serif text-base font-bold mb-5 text-gold-400">Service Times</h4>
            <ul className="space-y-4">
              {serviceTimes.map((s) => (
                <li key={s.day}>
                  <div className="text-sm font-bold text-white">{s.day}</div>
                  <div className="text-xs text-navy-200">{s.time}</div>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-base font-bold mb-5 text-gold-400">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
                <span className="text-navy-200 text-sm">Plot 12, Dei-Dei Road, Abuja, FCT, Nigeria</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold-400 flex-shrink-0" />
                <span className="text-navy-200 text-sm">+234 803 000 0000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold-400 flex-shrink-0" />
                <span className="text-navy-200 text-sm">hello@revivalyouth.org</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-14 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-navy-300 text-xs">
            © {new Date().getFullYear()} Revival Youth International. All rights reserved.
          </p>
          <p className="text-navy-300 text-xs flex items-center gap-1.5">
            Made with <Heart className="w-3 h-3 text-gold-400" fill="currentColor" /> for His glory
          </p>
        </div>
      </div>
    </footer>
  );
}
