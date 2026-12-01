import { useState, useEffect } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface Executive {
  id: string;
  rank: string;
  name: string;
  office: string;
  photo_url: string | null;
}

export default function ExecutiveCouncil() {
  const [executives, setExecutives] = useState<Executive[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data, error: err } = await supabase
        .from('executives')
        .select('id, rank, name, office, photo_url')
        .order('rank', { ascending: true });

      if (cancelled) return;
      if (err) {
        setError('Could not load leaders. Please try again later.');
        setLoading(false);
        return;
      }
      setExecutives(data || []);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="executives" className="relative py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="text-gold-600 font-bold tracking-widest text-xs uppercase mb-3">
            Our Leaders
          </div>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy-800">
            Executive <span className="text-gold-500">Council</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            The dedicated team that leads, serves, and shepherds our community with passion and purpose.
          </p>
        </div>

        {error && (
          <div className="max-w-2xl mx-auto mb-6 flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center gap-3 py-16">
            <Loader2 className="w-8 h-8 text-gold-500 animate-spin" />
            <p className="text-gray-400 text-sm">Loading leaders...</p>
          </div>
        ) : (
          <div className="space-y-4 max-w-5xl mx-auto">
            {executives.map((ex, i) => (
              <div
                key={ex.id}
                className="flex items-center gap-4 sm:gap-6 bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 hover:shadow-xl hover:border-gold-200 transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                {/* Ranking number */}
                <div className="font-serif text-2xl sm:text-3xl font-bold text-gold-500 w-10 sm:w-12 text-center flex-shrink-0">
                  {ex.rank}
                </div>

                {/* Static photo */}
                <div className="flex-shrink-0 w-[90px] h-[90px] rounded-xl overflow-hidden bg-gold-50 border border-gold-100">
                  {ex.photo_url ? (
                    <img
                      src={ex.photo_url}
                      alt={ex.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="font-serif text-2xl font-bold text-gold-400">
                        {ex.name ? ex.name.charAt(0).toUpperCase() : '?'}
                      </span>
                      <span className="hidden">No photo</span>
                    </div>
                  )}
                </div>

                {/* Name and office */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif text-base sm:text-lg lg:text-xl font-bold text-navy-800 truncate">
                    {ex.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 font-semibold truncate">
                    {ex.office}
                  </p>
                </div>

                {/* Decorative accent */}
                <div className="hidden sm:block w-2 h-16 rounded-full bg-gradient-to-b from-gold-400 to-gold-600 opacity-50 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
        </div>
        )}
      </div>
    </section>
  );
}
