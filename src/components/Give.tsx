import { Heart } from 'lucide-react';
import { whatsappGiveLink } from '@/lib/whatsapp';

const giveOptions = [
  { title: 'Tithes', desc: 'Partner with us through your regular tithes to sustain the work of the ministry.' },
  { title: 'Offerings', desc: 'Give a one-time or recurring offering to support our programs and operations.' },
  { title: 'Missions', desc: 'Fund outreach, evangelism, and community impact across Abuja and beyond.' },
];

export default function Give() {
  return (
    <section id="give" className="relative py-24 bg-navy-800 text-white overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute -top-20 left-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="text-gold-400 font-bold tracking-widest text-xs uppercase mb-3">Partner With Us</div>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Give to <span className="gold-text">the Mission</span>
          </h2>
          <p className="text-navy-100 max-w-2xl mx-auto text-lg">
            Your generosity fuels the work of the gospel — every gift makes a difference in someone's life.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {giveOptions.map((opt, i) => (
            <div
              key={opt.title}
              className="group bg-white/5 border border-white/10 rounded-2xl p-7 hover:bg-white/10 hover:border-gold-400/40 transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-gold-500/15 group-hover:bg-gold-500 flex items-center justify-center mb-5 transition-all duration-300">
                <Heart className="w-7 h-7 text-gold-400 group-hover:text-navy-800 transition-colors" fill="currentColor" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-2 group-hover:text-gold-300 transition-colors">
                {opt.title}
              </h3>
              <p className="text-navy-100 text-sm leading-relaxed">{opt.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href={whatsappGiveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-sm text-white transition-all duration-300 hover:shadow-2xl hover:scale-105"
            style={{ backgroundColor: '#25D366' }}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Give via WhatsApp
          </a>
          <p className="text-navy-200 text-xs mt-4">Contact us on WhatsApp to arrange your giving securely.</p>
        </div>
      </div>
    </section>
  );
}
