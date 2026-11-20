import { Music, BookOpen, HandHeart, Users, Baby, Globe, ArrowUpRight } from 'lucide-react';

const ministries = [
  {
    icon: Music,
    title: 'Worship & Creative Arts',
    desc: 'Vocalists, instrumentalists, dancers, and media technicians leading the church into God\'s presence.',
    tag: 'Ages 16+',
  },
  {
    icon: BookOpen,
    title: 'Bible Study',
    desc: 'Small groups meeting weekly across Dei-Dei to study the Word, pray together, and build deep friendships.',
    tag: 'All Ages',
  },
  {
    icon: HandHeart,
    title: 'Outreach & Missions',
    desc: 'Taking the gospel beyond our walls through street evangelism, hospital visits, and rural missions.',
    tag: 'Volunteer',
  },
  {
    icon: Users,
    title: 'Youth Fellowship',
    desc: 'A dynamic gathering for teens and young adults — real talk, real fun, real faith every Friday.',
    tag: 'Ages 13-25',
  },
  {
    icon: Baby,
    title: 'Children\'s Church',
    desc: 'A safe, joyful environment where kids experience God\'s love through songs, stories, and play.',
    tag: 'Ages 0-12',
  },
  {
    icon: Globe,
    title: 'Media & Tech',
    desc: 'Broadcasting services online, managing social platforms, and extending our reach across the globe.',
    tag: 'Volunteer',
  },
];

export default function Ministries() {
  return (
    <section id="ministries" className="relative py-24 bg-navy-800 text-white overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="text-gold-400 font-bold tracking-widest text-xs uppercase mb-3">Get Involved</div>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Find Your <span className="gold-text">Place to Serve</span>
          </h2>
          <p className="text-navy-100 max-w-2xl mx-auto text-lg">
            Every gift matters. Explore our ministries and discover where God is calling you to grow and give.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ministries.map((m, i) => (
            <div
              key={m.title}
              className="group bg-white/5 border border-white/10 rounded-2xl p-7 hover:bg-white/10 hover:border-gold-400/40 transition-all duration-300 cursor-pointer animate-fade-up"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="flex items-start justify-between mb-5">
                <div className="w-14 h-14 rounded-xl bg-gold-500/15 group-hover:bg-gold-500 flex items-center justify-center transition-all duration-300">
                  <m.icon className="w-7 h-7 text-gold-400 group-hover:text-navy-800 transition-colors" />
                </div>
                <span className="bg-white/10 text-gold-300 px-3 py-1 rounded-full text-[11px] font-bold">
                  {m.tag}
                </span>
              </div>
              <h3 className="font-serif text-xl font-bold mb-2 group-hover:text-gold-300 transition-colors">
                {m.title}
              </h3>
              <p className="text-navy-100 text-sm leading-relaxed mb-4">{m.desc}</p>
              <div className="flex items-center gap-1.5 text-gold-400 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
