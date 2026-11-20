import { Play, Clock, Download } from 'lucide-react';

const sermons = [
  {
    title: 'The Power of a Generous Heart',
    speaker: 'Pastor Samuel Okoro',
    date: 'Nov 17, 2026',
    duration: '42 min',
    series: 'Kingdom Habits',
  },
  {
    title: 'When God Says Wait',
    speaker: 'Minister Grace Bello',
    date: 'Nov 10, 2026',
    duration: '38 min',
    series: 'Kingdom Habits',
  },
  {
    title: 'Identity Before Assignment',
    speaker: 'Pastor Samuel Okoro',
    date: 'Nov 3, 2026',
    duration: '45 min',
    series: 'Kingdom Habits',
  },
];

export default function Sermons() {
  return (
    <section id="sermons" className="relative py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="text-gold-600 font-bold tracking-widest text-xs uppercase mb-3">Listen &amp; Watch</div>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy-800">
            Latest <span className="text-gold-500">Sermons</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Catch up on messages you missed or share one with a friend. New sermons every week.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {sermons.map((s, i) => (
            <div
              key={s.title}
              className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Thumbnail */}
              <div className="relative h-52 bg-gradient-to-br from-navy-700 to-navy-900 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 grid-pattern opacity-30" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gold-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />

                <button className="relative w-16 h-16 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 flex items-center justify-center group-hover:bg-gold-500 group-hover:border-gold-500 transition-all duration-300">
                  <Play className="w-7 h-7 text-white group-hover:text-navy-800 ml-1 transition-colors" fill="currentColor" />
                </button>

                <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-[11px] font-bold flex items-center gap-1.5">
                  <Clock className="w-3 h-3" /> {s.duration}
                </div>
                <div className="absolute top-3 right-3 bg-gold-500 text-navy-800 px-3 py-1 rounded-full text-[11px] font-bold">
                  {s.series}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="text-xs text-gray-400 font-semibold mb-2">{s.date}</div>
                <h3 className="font-serif text-lg font-bold text-navy-800 mb-2 group-hover:text-gold-600 transition-colors leading-snug">
                  {s.title}
                </h3>
                <p className="text-sm text-gray-500 mb-4">{s.speaker}</p>
                <div className="flex items-center gap-3 text-sm">
                  <button className="flex items-center gap-1.5 text-navy-800 font-bold hover:text-gold-600 transition-colors">
                    <Play className="w-4 h-4" /> Watch
                  </button>
                  <button className="flex items-center gap-1.5 text-gray-400 font-semibold hover:text-gold-600 transition-colors">
                    <Download className="w-4 h-4" /> Audio
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
