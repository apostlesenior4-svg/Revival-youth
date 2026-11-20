import { Heart, Cross, Flame, BookOpen, Users } from 'lucide-react';

const values = [
  { icon: Cross, title: 'Christ-Centered', desc: 'Everything we do flows from our love for Jesus and His finished work on the cross.' },
  { icon: Flame, title: 'Spirit-Empowered', desc: 'We pursue the Holy Spirit\'s power for daily living, bold witness, and authentic worship.' },
  { icon: BookOpen, title: 'Word-Grounded', desc: 'We build our lives on the truth of Scripture, teaching it with clarity and passion.' },
  { icon: Heart, title: 'Community-Driven', desc: 'We are a family — no one walks alone. We bear burdens, celebrate wins, grow together.' },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 pattern-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="animate-fade-up">
            <div className="text-gold-600 font-bold tracking-widest text-xs uppercase mb-4">
              Who We Are
            </div>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy-800 leading-tight mb-6">
              Raising a Generation
              <br />
              <span className="text-gold-500">On Fire for God</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-5">
              Revival Youth International began with a simple vision: to see young people in
              Abuja and beyond encounter the transforming love of Jesus Christ. From a small
              prayer group in Dei-Dei, we have grown into a vibrant family of believers
              representing many backgrounds and generations.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              We believe the church should feel like home — a place where questions are
              welcomed, wounds are healed, gifts are discovered, and every person is sent out
              with purpose. Whether you are exploring faith for the first time or looking for
              a community to belong to, there is a seat for you here.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-gray-200">
              <div>
                <div className="font-serif text-3xl font-bold text-gold-500">2015</div>
                <div className="text-xs text-gray-500 font-semibold mt-1">Founded</div>
              </div>
              <div>
                <div className="font-serif text-3xl font-bold text-gold-500">500+</div>
                <div className="text-xs text-gray-500 font-semibold mt-1">Members</div>
              </div>
              <div>
                <div className="font-serif text-3xl font-bold text-gold-500">12</div>
                <div className="text-xs text-gray-500 font-semibold mt-1">Ministries</div>
              </div>
            </div>
          </div>

          {/* Visual panel */}
          <div className="relative animate-fade-up" style={{ animationDelay: '0.15s' }}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-48 rounded-2xl bg-gradient-to-br from-navy-700 to-navy-900 flex items-center justify-center shadow-xl">
                  <div className="text-center">
                    <Flame className="w-10 h-10 text-gold-400 mx-auto mb-2" />
                    <div className="text-white text-sm font-semibold">Worship</div>
                  </div>
                </div>
                <div className="h-64 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-xl">
                  <div className="text-center">
                    <Users className="w-10 h-10 text-navy-800 mx-auto mb-2" />
                    <div className="text-navy-800 text-sm font-bold">Fellowship</div>
                  </div>
                </div>
              </div>
              <div className="space-y-4 mt-12">
                <div className="h-64 rounded-2xl bg-gradient-to-br from-navy-600 to-navy-800 flex items-center justify-center shadow-xl">
                  <div className="text-center">
                    <BookOpen className="w-10 h-10 text-gold-400 mx-auto mb-2" />
                    <div className="text-white text-sm font-semibold">The Word</div>
                  </div>
                </div>
                <div className="h-48 rounded-2xl bg-gradient-to-br from-gold-100 to-gold-300 flex items-center justify-center shadow-xl">
                  <div className="text-center">
                    <Heart className="w-10 h-10 text-gold-600 mx-auto mb-2" fill="currentColor" />
                    <div className="text-navy-800 text-sm font-bold">Service</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="text-center mb-12">
          <div className="text-gold-600 font-bold tracking-widest text-xs uppercase mb-3">Our Values</div>
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-navy-800">What Drives Us</h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val, i) => (
            <div
              key={val.title}
              className="group bg-white border border-gray-100 rounded-2xl p-7 hover:shadow-2xl hover:border-gold-200 transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-navy-50 group-hover:bg-gold-500 flex items-center justify-center mb-5 transition-all duration-300">
                <val.icon className="w-7 h-7 text-navy-800 group-hover:text-navy-800 transition-colors" />
              </div>
              <h4 className="font-serif text-lg font-bold text-navy-800 mb-2">{val.title}</h4>
              <p className="text-sm text-gray-600 leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

