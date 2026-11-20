import { Calendar, Clock, MapPin } from 'lucide-react';

const events = [
  {
    day: '24',
    month: 'NOV',
    title: 'Sunday Celebration Service',
    time: '9:00 AM & 11:00 AM',
    location: 'Main Auditorium, Dei-Dei',
    desc: 'Join us for powerful worship and an inspiring message. Holy Communion in first service.',
    accent: 'gold',
  },
  {
    day: '29',
    month: 'NOV',
    title: 'Friday Youth Night',
    time: '6:00 PM - 9:00 PM',
    location: 'Youth Hall',
    desc: 'An evening of games, live music, and real conversations about faith and life.',
    accent: 'navy',
  },
  {
    day: '07',
    month: 'DEC',
    title: 'Carols by Candlelight',
    time: '5:00 PM',
    location: 'Main Auditorium',
    desc: 'An evening of worship, Scripture, and carols as we celebrate the birth of our King.',
    accent: 'gold',
  },
  {
    day: '15',
    month: 'DEC',
    title: 'Community Outreach Day',
    time: '10:00 AM - 3:00 PM',
    location: 'Dei-Dei Market Square',
    desc: 'Sharing food, clothing, and the gospel with families in our community.',
    accent: 'navy',
  },
];

export default function Events() {
  return (
    <section id="events" className="relative py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="text-gold-600 font-bold tracking-widest text-xs uppercase mb-3">What's On</div>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy-800">
              Upcoming <span className="text-gold-500">Events</span>
            </h2>
          </div>
          <p className="text-gray-500 text-sm max-w-md md:text-right">
            Mark your calendar — we would love to see you at our next gathering.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {events.map((ev, i) => (
            <div
              key={ev.title}
              className="group flex gap-6 bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-2xl hover:border-gold-200 transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div
                className={`flex-shrink-0 w-20 h-24 rounded-xl flex flex-col items-center justify-center ${
                  ev.accent === 'gold'
                    ? 'bg-gold-500 text-navy-800'
                    : 'bg-navy-800 text-white'
                }`}
              >
                <span className="font-serif text-3xl font-bold leading-none">{ev.day}</span>
                <span className="text-xs font-bold tracking-widest mt-1">{ev.month}</span>
              </div>
              <div className="flex-1">
                <h3 className="font-serif text-lg font-bold text-navy-800 mb-1 group-hover:text-gold-600 transition-colors">
                  {ev.title}
                </h3>
                <div className="flex flex-wrap gap-x-4 gap-y-1 mb-2">
                  <span className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold">
                    <Clock className="w-3.5 h-3.5 text-gold-500" /> {ev.time}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-gold-500" /> {ev.location}
                  </span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{ev.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="inline-flex items-center gap-2 bg-navy-800 hover:bg-navy-700 text-white px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 hover:shadow-lg"
          >
            <Calendar className="w-4 h-4 text-gold-400" />
            Request Full Calendar
          </a>
        </div>
      </div>
    </section>
  );
}
