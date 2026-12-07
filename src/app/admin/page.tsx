'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Users, MessageSquare, Check, X, ArrowLeft, RefreshCw } from 'lucide-react';
import { useRSVP, useGuestbook } from '@/hooks/useFirestore';
import type { RSVPEntry, GuestbookEntry } from '@/types';

const ADMIN_PASS = process.env.NEXT_PUBLIC_ADMIN_PASSWORD ?? 'waheguru2026';

export default function AdminPage() {
  const [auth, setAuth]       = useState(false);
  const [pass, setPass]       = useState('');
  const [error, setError]     = useState('');
  const [tab, setTab]         = useState<'rsvp' | 'guestbook'>('rsvp');
  const [rsvps, setRsvps]     = useState<RSVPEntry[]>([]);
  const [wishes, setWishes]   = useState<GuestbookEntry[]>([]);
  const [loading, setLoading] = useState(false);

  const { fetchAll }         = useRSVP();
  const { fetchEntries }     = useGuestbook();

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    if (pass === ADMIN_PASS) { setAuth(true); setError(''); }
    else setError('Incorrect password.');
  };

  const load = async () => {
    setLoading(true);
    const [r, w] = await Promise.all([fetchAll(), fetchEntries(100)]);
    setRsvps(r);
    setWishes(w);
    setLoading(false);
  };

  useEffect(() => { if (auth) load(); }, [auth]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!auth) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#080503' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-sm mx-6"
        >
          <div
            className="rounded-3xl p-8"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(201,168,76,0.2)',
              backdropFilter: 'blur(20px)',
            }}
          >
            <div className="flex flex-col items-center mb-8">
              <Lock size={32} color="#C9A84C" className="mb-4" />
              <h1 className="font-display font-light text-2xl" style={{ color: '#F5E6C8' }}>
                Admin Access
              </h1>
              <p className="font-ui text-xs mt-1" style={{ color: 'rgba(245,230,200,0.4)' }}>
                Simran ♡ Harman Wedding
              </p>
            </div>

            <form onSubmit={login} className="space-y-4">
              <input
                type="password"
                value={pass}
                onChange={e => setPass(e.target.value)}
                placeholder="Password"
                autoComplete="current-password"
                className="w-full rounded-xl px-4 py-3 font-ui text-sm outline-none"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(201,168,76,0.2)',
                  color: '#F5E6C8',
                }}
              />
              {error && (
                <p className="font-ui text-xs text-center" style={{ color: '#B76E79' }}>{error}</p>
              )}
              <button
                type="submit"
                className="w-full py-3 rounded-xl font-ui text-sm font-medium tracking-widest uppercase"
                style={{
                  background: 'linear-gradient(135deg, #8B6914, #C9A84C)',
                  color: '#1a0e03',
                }}
              >
                Enter
              </button>
            </form>

            <a
              href="/"
              className="flex items-center justify-center gap-2 mt-6 font-ui text-xs"
              style={{ color: 'rgba(201,168,76,0.4)' }}
            >
              <ArrowLeft size={12} />
              Back to wedding
            </a>
          </div>
        </motion.div>
      </div>
    );
  }

  const attending = rsvps.filter(r => r.attending === 'yes');
  const declining = rsvps.filter(r => r.attending === 'no');
  const totalGuests = attending.reduce((sum, r) => sum + (r.guests || 1), 0);

  return (
    <div className="min-h-screen" style={{ background: '#080503' }}>
      <div
        className="sticky top-0 z-50 px-6 py-4 flex items-center justify-between"
        style={{ background: 'rgba(8,5,3,0.9)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(201,168,76,0.15)' }}
      >
        <div className="flex items-center gap-3">
          <span className="font-punjabi text-2xl" style={{ color: '#C9A84C' }}>ੴ</span>
          <div>
            <h1 className="font-display font-light text-lg" style={{ color: '#F5E6C8' }}>
              Admin Panel
            </h1>
            <p className="font-ui text-xs" style={{ color: 'rgba(245,230,200,0.4)' }}>
              Simran ♡ Harman Wedding
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={load} className="p-2 rounded-xl" style={{ border: '1px solid rgba(201,168,76,0.2)', color: '#C9A84C' }}>
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          </button>
          <a href="/" className="px-4 py-2 rounded-xl font-ui text-xs" style={{ border: '1px solid rgba(201,168,76,0.2)', color: 'rgba(245,230,200,0.6)' }}>
            View Site
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Total RSVPs',   value: rsvps.length,       icon: <Users size={18} />,          color: '#C9A84C' },
            { label: 'Attending',     value: attending.length,   icon: <Check size={18} />,          color: '#4ade80' },
            { label: 'Declining',     value: declining.length,   icon: <X size={18} />,              color: '#f87171' },
            { label: 'Total Guests',  value: totalGuests,        icon: <MessageSquare size={18} />,  color: '#a78bfa' },
          ].map(stat => (
            <div
              key={stat.label}
              className="rounded-2xl p-5"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(201,168,76,0.15)' }}
            >
              <span style={{ color: stat.color }}>{stat.icon}</span>
              <p className="font-display font-light text-3xl mt-3 mb-1" style={{ color: '#F5E6C8' }}>
                {stat.value}
              </p>
              <p className="font-ui text-xs" style={{ color: 'rgba(245,230,200,0.45)' }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="flex gap-3 mb-6">
          {['rsvp', 'guestbook'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t as 'rsvp' | 'guestbook')}
              className="px-6 py-2.5 rounded-xl font-ui text-xs tracking-widest uppercase transition-all duration-200"
              style={{
                background: tab === t ? 'linear-gradient(135deg, #8B6914, #C9A84C)' : 'rgba(255,255,255,0.04)',
                color:      tab === t ? '#1a0e03' : 'rgba(245,230,200,0.55)',
                border:     tab === t ? 'none' : '1px solid rgba(201,168,76,0.2)',
              }}
            >
              {t === 'rsvp' ? `RSVPs (${rsvps.length})` : `Guestbook (${wishes.length})`}
            </button>
          ))}
        </div>

        {tab === 'rsvp' && (
          <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(201,168,76,0.15)' }}>
            {rsvps.length === 0 ? (
              <EmptyState text="No RSVPs yet. Share the website to start collecting responses!" loading={loading} />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full font-ui text-sm">
                  <thead>
                    <tr style={{ background: 'rgba(201,168,76,0.08)', borderBottom: '1px solid rgba(201,168,76,0.15)' }}>
                      {['Name', 'Phone', 'Attending', 'Guests', 'Meal', 'Message', 'Date'].map(h => (
                        <th key={h} className="text-left px-4 py-3 text-xs tracking-widest uppercase" style={{ color: 'rgba(201,168,76,0.7)' }}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rsvps.map((r, i) => (
                      <tr
                        key={r.id}
                        style={{
                          background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent',
                          borderBottom: '1px solid rgba(255,255,255,0.05)',
                        }}
                      >
                        <td className="px-4 py-3" style={{ color: '#F5E6C8' }}>{r.name}</td>
                        <td className="px-4 py-3" style={{ color: 'rgba(245,230,200,0.6)' }}>{r.phone || '—'}</td>
                        <td className="px-4 py-3">
                          <span
                            className="px-2 py-1 rounded-full text-xs"
                            style={{
                              background: r.attending === 'yes' ? 'rgba(74,222,128,0.15)' : r.attending === 'no' ? 'rgba(248,113,113,0.15)' : 'rgba(201,168,76,0.15)',
                              color: r.attending === 'yes' ? '#4ade80' : r.attending === 'no' ? '#f87171' : '#C9A84C',
                            }}
                          >
                            {r.attending === 'yes' ? '✓ Yes' : r.attending === 'no' ? '✗ No' : '~ Maybe'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center" style={{ color: 'rgba(245,230,200,0.6)' }}>{r.guests}</td>
                        <td className="px-4 py-3" style={{ color: 'rgba(245,230,200,0.6)' }}>{r.mealPreference}</td>
                        <td className="px-4 py-3 max-w-xs" style={{ color: 'rgba(245,230,200,0.5)', wordBreak: 'break-word' }}>
                          {r.message || '—'}
                        </td>
                        <td className="px-4 py-3 text-xs" style={{ color: 'rgba(245,230,200,0.35)', whiteSpace: 'nowrap' }}>
                          {r.createdAt ? new Date(r.createdAt as string).toLocaleDateString() : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {tab === 'guestbook' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {wishes.length === 0 ? (
              <div className="col-span-2">
                <EmptyState text="No guestbook entries yet." loading={loading} />
              </div>
            ) : (
              wishes.map(w => (
                <div
                  key={w.id}
                  className="rounded-2xl p-5"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(201,168,76,0.12)' }}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl flex-shrink-0">{w.emoji}</span>
                    <div>
                      <p className="font-ui font-medium text-sm mb-1" style={{ color: '#C9A84C' }}>{w.name}</p>
                      <p className="font-ui text-sm leading-relaxed" style={{ color: 'rgba(245,230,200,0.65)' }}>{w.message}</p>
                      <p className="font-ui text-xs mt-2" style={{ color: 'rgba(245,230,200,0.25)' }}>
                        {w.createdAt ? new Date(w.createdAt as string).toLocaleDateString() : ''}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function EmptyState({ text, loading }: { text: string; loading: boolean }) {
  return (
    <div className="py-20 flex flex-col items-center gap-3">
      {loading ? (
        <RefreshCw size={24} color="#C9A84C" className="animate-spin" />
      ) : (
        <MessageSquare size={32} color="rgba(201,168,76,0.3)" />
      )}
      <p className="font-ui text-sm" style={{ color: 'rgba(245,230,200,0.35)' }}>{loading ? 'Loading…' : text}</p>
    </div>
  );
}
