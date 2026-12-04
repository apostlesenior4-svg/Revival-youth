import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { whatsappGroupLink } from '@/lib/whatsapp';

const contactInfo = [
  { icon: MapPin, label: 'Address', value: 'Plot 12, Dei-Dei Road, Abuja, FCT, Nigeria' },
  { icon: Phone, label: 'Phone', value: '+234 803 000 0000' },
  { icon: Mail, label: 'Email', value: 'hello@revivalyouth.org' },
  { icon: Clock, label: 'Service Times', value: 'Sun 9AM & 11AM | Wed 6PM' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    setStatus('loading');
    setErrorMsg('');

    const { error } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      subject: form.subject.trim() || null,
      message: form.message.trim(),
    });

    if (error) {
      setErrorMsg('Something went wrong. Please try again or call us directly.');
      setStatus('error');
      return;
    }

    setStatus('success');
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="relative py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="text-gold-600 font-bold tracking-widest text-xs uppercase mb-3">Reach Out</div>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy-800">
            We'd Love to <span className="text-gold-500">Hear From You</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Whether you have a question, a prayer request, or just want to say hello — we're here for you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-4">
            {contactInfo.map((info) => (
              <div
                key={info.label}
                className="flex items-start gap-4 bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-lg hover:border-gold-200 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-navy-800 flex items-center justify-center flex-shrink-0">
                  <info.icon className="w-6 h-6 text-gold-400" />
                </div>
                <div>
                  <div className="text-xs font-bold tracking-widest text-gold-600 uppercase mb-1">
                    {info.label}
                  </div>
                  <div className="text-sm text-gray-700 font-semibold">{info.value}</div>
                </div>
              </div>
            ))}

            <div className="bg-navy-800 text-white rounded-2xl p-6 mt-6">
              <h3 className="font-serif text-lg font-bold mb-2">Visiting for the first time?</h3>
              <p className="text-navy-100 text-sm leading-relaxed mb-4">
                We've saved a seat for you. Come as you are — you'll be welcomed like family.
              </p>
              <div className="bg-gold-500 text-navy-800 rounded-xl px-4 py-3 text-center font-bold text-sm mb-3">
                Plan Your Visit This Sunday
              </div>
              <a
                href={whatsappGroupLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full text-white rounded-xl px-4 py-3 font-bold text-sm transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
                style={{ backgroundColor: '#25D366' }}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Join us on WhatsApp
              </a>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3">
            <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-up">
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-navy-800 mb-2">Message Sent!</h3>
                  <p className="text-gray-500 max-w-md">
                    Thank you for reaching out. We'll get back to you within 48 hours. In the meantime,
                    feel free to join us at any of our services.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-6 text-gold-600 font-bold text-sm hover:text-gold-700 transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold tracking-widest text-gray-500 uppercase mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        disabled={status === 'loading'}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-gold-400 focus:outline-none text-sm font-medium text-navy-800 transition-colors disabled:opacity-60"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold tracking-widest text-gray-500 uppercase mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        disabled={status === 'loading'}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-gold-400 focus:outline-none text-sm font-medium text-navy-800 transition-colors disabled:opacity-60"
                        placeholder="you@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold tracking-widest text-gray-500 uppercase mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        disabled={status === 'loading'}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-gold-400 focus:outline-none text-sm font-medium text-navy-800 transition-colors disabled:opacity-60"
                        placeholder="+234 ..."
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold tracking-widest text-gray-500 uppercase mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        disabled={status === 'loading'}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-gold-400 focus:outline-none text-sm font-medium text-navy-800 transition-colors disabled:opacity-60"
                        placeholder="How can we help?"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold tracking-widest text-gray-500 uppercase mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      disabled={status === 'loading'}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-gold-400 focus:outline-none text-sm font-medium text-navy-800 transition-colors resize-none disabled:opacity-60"
                      placeholder="Tell us what's on your heart..."
                    />
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-2 bg-red-50 text-red-700 rounded-xl px-4 py-3 text-sm font-semibold">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" /> {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full bg-navy-800 hover:bg-navy-900 text-white py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-xl disabled:opacity-60"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
