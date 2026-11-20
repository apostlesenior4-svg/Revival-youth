import { MapPin, Clock, Users, ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative bg-navy-800 text-white overflow-hidden">
      <div className="absolute inset-0 hero-pattern" />
      <div className="absolute inset-0 grid-pattern opacity-40" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-navy-400/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 bg-gold-500/15 border border-gold-500/30 px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-gold-400 rounded-full animate-pulse" />
            <span className="text-gold-300 text-xs font-bold tracking-widest uppercase">
              Welcome Home
            </span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] mb-6">
            A Place to Belong,
            <br />
            <span className="gold-text">A Family to Grow With</span>
          </h1>

          <p className="text-navy-100 text-lg max-w-xl leading-relaxed mb-8">
            Revival Youth International is a Christ-centered community in Dei-Dei, Abuja,
            raising a generation of passionate worshippers, grounded in the Word and
            empowered to transform their world.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="group bg-gold-500 hover:bg-gold-400 text-navy-800 px-7 py-3.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/30"
            >
              Plan Your Visit
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#sermons"
              onClick={(e) => { e.preventDefault(); document.querySelector('#sermons')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="group border border-white/30 hover:border-gold-400 hover:bg-white/5 text-white px-7 py-3.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all duration-300"
            >
              <Play className="w-4 h-4 text-gold-400" fill="currentColor" />
              Watch a Sermon
            </a>
          </div>

          <div className="flex flex-wrap gap-8 pt-8 border-t border-white/15">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-gold-400" />
              <div>
                <div className="font-bold text-sm">Sundays 9 &amp; 11 AM</div>
                <div className="text-xs text-navy-200">Prayer: Wed 6 PM</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gold-400" />
              <div>
                <div className="font-bold text-sm">Dei-Dei, Abuja</div>
                <div className="text-xs text-navy-200">FCT, Nigeria</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-gold-400" />
              <div>
                <div className="font-bold text-sm">500+ Members</div>
                <div className="text-xs text-navy-200">One Family</div>
              </div>
            </div>
          </div>
        </div>

        {/* Visual panel */}
        <div className="relative hidden lg:block animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <div className="relative rounded-3xl overflow-hidden h-[520px] bg-gradient-to-br from-navy-700 via-navy-800 to-navy-900 border border-white/10 shadow-2xl">
            {/* Decorative worship scene */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-800/50 to-transparent" />
            <div className="absolute inset-0 grid-pattern opacity-30" />

            {/* Abstract light rays */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-64 h-64 rounded-full bg-gold-500/20 blur-3xl animate-float" />
            </div>
            <div className="absolute top-1/3 left-1/3 w-2 h-40 bg-gradient-to-b from-gold-400/40 to-transparent rotate-12 blur-sm" />
            <div className="absolute top-1/4 right-1/3 w-2 h-52 bg-gradient-to-b from-gold-400/30 to-transparent -rotate-12 blur-sm" />
            <div className="absolute top-1/2 right-1/4 w-2 h-32 bg-gradient-to-b from-gold-400/20 to-transparent rotate-6 blur-sm" />

            {/* Floating verse card */}
            <div className="absolute top-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 max-w-[200px] animate-float" style={{ animationDelay: '1s' }}>
              <div className="text-gold-300 text-xs font-bold tracking-widest uppercase mb-2">Verse of the Week</div>
              <p className="text-white text-sm italic leading-relaxed">
                "Don't let anyone look down on you because you are young, but set an example..."
              </p>
              <div className="text-gold-400 text-xs font-semibold mt-2">1 Timothy 4:12</div>
            </div>

            {/* Bottom welcome card */}
            <div className="absolute bottom-6 left-6 right-6 bg-white text-navy-800 rounded-2xl p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-sm mb-1">Next Service</div>
                  <p className="text-xs text-gray-500">Sunday, 9:00 AM &amp; 11:00 AM</p>
                </div>
                <div className="bg-gold-100 text-gold-700 px-3 py-1.5 rounded-full text-[11px] font-bold">
                  All Welcome
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
