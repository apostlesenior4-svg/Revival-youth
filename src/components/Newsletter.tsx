import { useState } from 'react';
import { Mail, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus('loading');
    setErrorMsg('');

    const { error } = await supabase
      .from('newsletter_subscribers')
      .insert({ email: email.trim() });

    if (error) {
      if (error.code === '23505') {
        setErrorMsg('You are already subscribed — thank you!');
        setStatus('success');
        setEmail('');
        return;
      }
      setErrorMsg('Something went wrong. Please try again.');
      setStatus('error');
      return;
    }

    setStatus('success');
    setEmail('');
  };

  return (
    <section className="relative py-20 bg-gradient-to-br from-gold-500 to-gold-600 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-10" />
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/15 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-navy-800/10 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-navy-800 mb-6">
          <Mail className="w-8 h-8 text-gold-400" />
        </div>
        <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-navy-800 mb-3">
          Stay Connected
        </h2>
        <p className="text-navy-700 text-base md:text-lg max-w-xl mx-auto mb-8">
          Get weekly encouragement, event updates, and fresh sermons delivered to your inbox.
        </p>

        {status === 'success' ? (
          <div className="inline-flex items-center gap-3 bg-white rounded-xl px-6 py-4 shadow-lg animate-fade-up">
            <CheckCircle className="w-6 h-6 text-green-600" />
            <span className="font-semibold text-navy-800">
              {errorMsg || "You're subscribed! Welcome to the family."}
            </span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              disabled={status === 'loading'}
              className="flex-1 px-5 py-3.5 rounded-xl text-sm font-medium text-navy-800 bg-white border-2 border-transparent focus:border-navy-800 focus:outline-none placeholder:text-gray-400 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="bg-navy-800 hover:bg-navy-900 text-white px-6 py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-lg disabled:opacity-60"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Subscribing...
                </>
              ) : (
                'Subscribe'
              )}
            </button>
          </form>
        )}

        {status === 'error' && (
          <div className="mt-4 inline-flex items-center gap-2 text-navy-800 bg-white/30 rounded-lg px-4 py-2 text-sm font-semibold">
            <AlertCircle className="w-4 h-4" /> {errorMsg}
          </div>
        )}

        <p className="text-navy-700/70 text-xs mt-4">No spam, just encouragement. Unsubscribe anytime.</p>
      </div>
    </section>
  );
}
