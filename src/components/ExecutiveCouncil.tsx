import { useState, useEffect, useRef, useCallback } from 'react';
import { Upload, X, Pencil, Check, Loader2, AlertCircle, Lock, LogOut } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAdmin } from '@/hooks/useAdmin';
import AdminLoginModal from '@/components/AdminLoginModal';

interface Executive {
  id: string;
  rank: string;
  name: string;
  office: string;
  photo_url: string | null;
}

export default function ExecutiveCouncil() {
  const { isAdmin, loading: authLoading, signIn, signOut } = useAdmin();
  const [loginOpen, setLoginOpen] = useState(false);
  const [executives, setExecutives] = useState<Executive[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editOffice, setEditOffice] = useState('');
  const [savingId, setSavingId] = useState<string | null>(null);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const fetchExecutives = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error: err } = await supabase
      .from('executives')
      .select('id, rank, name, office, photo_url')
      .order('rank', { ascending: true });

    if (err) {
      setError('Could not load leaders. Please try again later.');
      setLoading(false);
      return;
    }
    setExecutives(data || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchExecutives();
  }, [fetchExecutives]);

  const startEdit = (ex: Executive) => {
    setEditingId(ex.id);
    setEditName(ex.name);
    setEditOffice(ex.office);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName('');
    setEditOffice('');
  };

  const saveEdit = async (id: string) => {
    const trimmedName = editName.trim();
    const trimmedOffice = editOffice.trim();
    if (!trimmedName || !trimmedOffice) return;

    setSavingId(id);
    const { error: err } = await supabase
      .from('executives')
      .update({ name: trimmedName, office: trimmedOffice, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (err) {
      setError('Could not save changes. Please try again.');
      setSavingId(null);
      return;
    }

    setExecutives((prev) =>
      prev.map((ex) =>
        ex.id === id ? { ...ex, name: trimmedName, office: trimmedOffice } : ex
      )
    );
    setSavingId(null);
    setEditingId(null);
  };

  const handlePhotoChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>, ex: Executive) => {
      const file = e.target.files?.[0];
      if (!file) return;

      setUploadingId(ex.id);
      setError(null);

      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const filePath = `${ex.rank}-${Date.now()}.${ext}`;

      const { error: uploadErr } = await supabase.storage
        .from('leader-photos')
        .upload(filePath, file, { upsert: true });

      if (uploadErr) {
        setError('Could not upload photo. Please try again.');
        setUploadingId(null);
        e.target.value = '';
        return;
      }

      const { data: urlData } = supabase.storage
        .from('leader-photos')
        .getPublicUrl(filePath);

      const photoUrl = urlData.publicUrl;

      const { error: dbErr } = await supabase
        .from('executives')
        .update({ photo_url: photoUrl, updated_at: new Date().toISOString() })
        .eq('id', ex.id);

      if (dbErr) {
        setError('Photo uploaded but could not update the profile. Please try again.');
        setUploadingId(null);
        e.target.value = '';
        return;
      }

      setExecutives((prev) =>
        prev.map((item) => (item.id === ex.id ? { ...item, photo_url: photoUrl } : item))
      );
      setUploadingId(null);
      e.target.value = '';
    },
    []
  );

  const handleRemovePhoto = useCallback(
    async (e: React.MouseEvent, ex: Executive) => {
      e.stopPropagation();
      if (!ex.photo_url) return;

      setUploadingId(ex.id);

      const { error: dbErr } = await supabase
        .from('executives')
        .update({ photo_url: null, updated_at: new Date().toISOString() })
        .eq('id', ex.id);

      if (dbErr) {
        setError('Could not remove photo. Please try again.');
        setUploadingId(null);
        return;
      }

      setExecutives((prev) =>
        prev.map((item) => (item.id === ex.id ? { ...item, photo_url: null } : item))
      );
      setUploadingId(null);
    },
    []
  );

  const isEditing = (ex: Executive) => editingId === ex.id;
  const isSaving = (ex: Executive) => savingId === ex.id;
  const isUploading = (ex: Executive) => uploadingId === ex.id;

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
            <button onClick={() => setError(null)} className="ml-auto text-red-500 hover:text-red-700">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {loading || authLoading ? (
          <div className="flex flex-col items-center gap-3 py-16">
            <Loader2 className="w-8 h-8 text-gold-500 animate-spin" />
            <p className="text-gray-400 text-sm">Loading leaders...</p>
          </div>
        ) : (
          <>
            {/* Admin controls — only visible after developer sign-in */}
            <div className="flex justify-center mb-8">
              {isAdmin ? (
                <button
                  onClick={() => { signOut(); }}
                  className="inline-flex items-center gap-2 bg-navy-800 hover:bg-navy-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out (Admin)
                </button>
              ) : (
                <button
                  onClick={() => setLoginOpen(true)}
                  className="inline-flex items-center gap-2 bg-navy-800 hover:bg-navy-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors"
                >
                  <Lock className="w-3.5 h-3.5" />
                  Admin Sign In
                </button>
              )}
            </div>

            <div className="space-y-4 max-w-5xl mx-auto">
              {executives.map((ex, i) => (
                <div
                  key={ex.id}
                  className="group flex items-center gap-4 sm:gap-6 bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 hover:shadow-xl hover:border-gold-200 transition-all duration-300 animate-fade-up"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  {/* Ranking number */}
                  <div className="font-serif text-2xl sm:text-3xl font-bold text-gold-500 w-10 sm:w-12 text-center flex-shrink-0">
                    {ex.rank}
                  </div>

                  {/* Photo — static for visitors, clickable upload for admin */}
                  <div className="flex-shrink-0 relative">
                    {isAdmin ? (
                      <>
                        <input
                          ref={(el) => { fileInputRefs.current[ex.id] = el; }}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handlePhotoChange(e, ex)}
                        />
                        <button
                          onClick={() => fileInputRefs.current[ex.id]?.click()}
                          disabled={isUploading(ex)}
                          className="w-[90px] h-[90px] rounded-xl border-2 border-dashed border-gold-500 bg-gold-50/50 flex items-center justify-center overflow-hidden hover:border-gold-600 hover:bg-gold-100/50 transition-all duration-300 relative group/photo disabled:opacity-60"
                          aria-label={`Upload photo for ${ex.name}`}
                        >
                          {isUploading(ex) ? (
                            <Loader2 className="w-6 h-6 text-gold-500 animate-spin" />
                          ) : ex.photo_url ? (
                            <>
                              <img
                                src={ex.photo_url}
                                alt={ex.name}
                                className="w-full h-full object-cover rounded-lg"
                              />
                              <div className="absolute inset-0 bg-black/0 group-hover/photo:bg-black/30 transition-all duration-300 flex items-center justify-center gap-1">
                                <span className="opacity-0 group-hover/photo:opacity-100 transition-opacity w-8 h-8 rounded-full bg-white/90 flex items-center justify-center">
                                  <Upload className="w-4 h-4 text-navy-800" />
                                </span>
                                <span
                                  role="button"
                                  tabIndex={0}
                                  onClick={(e) => handleRemovePhoto(e, ex)}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                      e.preventDefault();
                                      e.stopPropagation();
                                      handleRemovePhoto(e as unknown as React.MouseEvent, ex);
                                    }
                                  }}
                                  className="opacity-0 group-hover/photo:opacity-100 transition-opacity w-8 h-8 rounded-full bg-white/90 flex items-center justify-center cursor-pointer"
                                  aria-label={`Remove photo for ${ex.name}`}
                                >
                                  <X className="w-4 h-4 text-red-600" />
                                </span>
                              </div>
                            </>
                          ) : (
                            <div className="flex flex-col items-center gap-1.5 px-1">
                              <Upload className="w-5 h-5 text-gold-500" />
                              <span className="text-[9px] font-bold text-gold-600 text-center leading-tight tracking-wide uppercase">
                                Add Photo
                              </span>
                            </div>
                          )}
                        </button>
                      </>
                    ) : (
                      <div className="w-[90px] h-[90px] rounded-xl overflow-hidden bg-gold-50 border border-gold-100">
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
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Name and office — editable only for admin */}
                  <div className="flex-1 min-w-0">
                    {isAdmin && isEditing(ex) ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="w-full font-serif text-base sm:text-lg lg:text-xl font-bold text-navy-800 bg-gold-50 border border-gold-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-gold-400"
                          placeholder="Full name"
                          autoFocus
                        />
                        <input
                          type="text"
                          value={editOffice}
                          onChange={(e) => setEditOffice(e.target.value)}
                          className="w-full text-xs sm:text-sm text-gray-600 font-semibold bg-gray-50 border border-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-gold-400"
                          placeholder="Role / office"
                        />
                      </div>
                    ) : (
                      <>
                        <h3 className={`font-serif text-base sm:text-lg lg:text-xl font-bold truncate ${ex.name ? 'text-navy-800' : 'text-gray-300 italic'}`}>
                          {ex.name || 'No name yet'}
                        </h3>
                        <p className={`text-xs sm:text-sm font-semibold truncate ${ex.office ? 'text-gray-500' : 'text-gray-300 italic'}`}>
                          {ex.office || 'No role yet'}
                        </p>
                      </>
                    )}
                  </div>

                  {/* Edit / Save / Cancel — admin only */}
                  {isAdmin && (
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {isEditing(ex) ? (
                        <>
                          <button
                            onClick={() => saveEdit(ex.id)}
                            disabled={isSaving(ex)}
                            className="flex items-center gap-1.5 bg-gold-500 hover:bg-gold-600 disabled:opacity-50 text-navy-800 px-3 py-2 rounded-lg text-xs font-bold transition-all"
                            aria-label="Save changes"
                          >
                            {isSaving(ex) ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Check className="w-4 h-4" />
                            )}
                            <span className="hidden sm:inline">Save</span>
                          </button>
                          <button
                            onClick={cancelEdit}
                            disabled={isSaving(ex)}
                            className="flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-2 rounded-lg text-xs font-bold transition-all"
                            aria-label="Cancel edit"
                          >
                            <X className="w-4 h-4" />
                            <span className="hidden sm:inline">Cancel</span>
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => startEdit(ex)}
                          disabled={isUploading(ex)}
                          className="flex items-center gap-1.5 bg-navy-800 hover:bg-navy-700 disabled:opacity-50 text-white px-3 py-2 rounded-lg text-xs font-bold transition-all hover:shadow-lg"
                          aria-label={`Edit ${ex.name}`}
                        >
                          <Pencil className="w-4 h-4" />
                          <span className="hidden sm:inline">Edit</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <AdminLoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSignIn={signIn}
      />
    </section>
  );
}
