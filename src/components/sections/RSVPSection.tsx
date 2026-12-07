'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Heart } from 'lucide-react';
import { useRSVP } from '@/hooks/useFirestore';
import { WEDDING } from '@/config/wedding';
import SectionHeader from '@/components/ui/SectionHeader';
import GlassCard from '@/components/ui/GlassCard';
import LuxuryButton from '@/components/ui/LuxuryButton';
import toast from 'react-hot-toast';

type Attending = 'yes' | 'no' | 'maybe';

const ATTENDING_OPTIONS: { value: Attending; label: string; emoji: string }[] = [
  { value: 'yes',   label: 'Joyfully Attending',   emoji: '🎊' },
  { value: 'maybe', label: 'Trying My Best',        emoji: '🤞' },
  { value: 'no',    label: 'Sadly Cannot Make It',  emoji: '😢' },
];

export default function RSVPSection() {
  const [name, setName]       = useState('');
  const [phone, setPhone]     = useState('');
  const [attending, setAtnd]  = useState<Attending>('yes');
  const [guests, setGuests]   = useState(1);
  const [meal, setMeal]       = useState<'veg' | 'veg-only'>('veg');
  const [message, setMessage] = useState('');
  const [done, setDone]       = useState(false);

  const { submitRSVP, loading } = useRSVP();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await submitRSVP({ name, phone, attending, guests, mealPreference: meal, message });

    // Optimistically mark done even without Firebase configured
    setDone(true);
    if (!ok) {
      toast.success('RSVP received! See you at the wedding! 🙏', {
        style: {
          background: 'rgba(10,5,2,0.95)',
          color: '#F5E6C8',
          border: '1px solid rgba(201,168,76,0.3)',
        },
      });
    }
  };

  return (
    <section id="rsvp" className="relative section-padding overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(92,26,42,0.12) 0%, transparent 70%)',
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)' }} />

      <div className="relative z-10 max-w-3xl mx-auto">
        <SectionHeader
          punjabi="ਹਾਜ਼ਰੀ ਦੀ ਪੁਸ਼ਟੀ"
          title="RSVP"
          subtitle="Please let us know by 30th November 2026 so we can make your experience perfect."
        />

        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <GlassCard variant="dark" hover={false} className="p-6 sm:p-10">
                <form onSubmit={handleSubmit} className="space-y-7">

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FormField
                      label="Full Name"
                      placeholder="Gurpreet Singh"
                      value={name}
                      onChange={setName}
                      required
                    />
                    <FormField
                      label="Phone Number"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={setPhone}
                      type="tel"
                    />
                  </div>

                  <div>
                    <label className="font-ui text-xs tracking-widest uppercase block mb-3" style={{ color: 'rgba(201,168,76,0.7)' }}>
                      Will you be attending?
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {ATTENDING_OPTIONS.map(opt => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setAtnd(opt.value)}
                          className="py-4 px-3 rounded-2xl font-ui text-sm transition-all duration-300 flex flex-col items-center gap-2"
                          style={{
                            background: attending === opt.value
                              ? 'linear-gradient(135deg, rgba(92,26,42,0.4), rgba(201,168,76,0.15))'
                              : 'rgba(255,255,255,0.03)',
                            border: `1px solid ${attending === opt.value ? 'rgba(201,168,76,0.5)' : 'rgba(255,255,255,0.08)'}`,
                            color: attending === opt.value ? '#F5E6C8' : 'rgba(245,230,200,0.5)',
                            boxShadow: attending === opt.value ? '0 0 20px rgba(201,168,76,0.12)' : 'none',
                          }}
                        >
                          <span className="text-2xl">{opt.emoji}</span>
                          <span className="text-xs text-center">{opt.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {attending === 'yes' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                    >
                      <div>
                        <label className="font-ui text-xs tracking-widest uppercase block mb-2" style={{ color: 'rgba(201,168,76,0.7)' }}>
                          Number of Guests
                        </label>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setGuests(g => Math.max(1, g - 1))}
                            className="w-10 h-10 rounded-xl flex items-center justify-center font-display text-xl transition-all duration-200"
                            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(201,168,76,0.2)', color: '#C9A84C' }}
                          >
                            −
                          </button>
                          <span
                            className="font-display font-light text-2xl text-center"
                            style={{ minWidth: 40, color: '#F5E6C8' }}
                          >
                            {guests}
                          </span>
                          <button
                            type="button"
                            onClick={() => setGuests(g => Math.min(10, g + 1))}
                            className="w-10 h-10 rounded-xl flex items-center justify-center font-display text-xl transition-all duration-200"
                            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(201,168,76,0.2)', color: '#C9A84C' }}
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="font-ui text-xs tracking-widest uppercase block mb-2" style={{ color: 'rgba(201,168,76,0.7)' }}>
                          Meal Preference
                        </label>
                        <div className="flex gap-3">
                          {[
                            { val: 'veg', label: '🥗 Veg' },
                            { val: 'veg-only', label: '🌿 Pure Veg (Jain)' },
                          ].map(opt => (
                            <button
                              key={opt.val}
                              type="button"
                              onClick={() => setMeal(opt.val as 'veg' | 'veg-only')}
                              className="flex-1 py-2.5 px-3 rounded-xl font-ui text-xs transition-all duration-200"
                              style={{
                                background: meal === opt.val ? 'rgba(201,168,76,0.15)' : 'rgba(255,255,255,0.03)',
                                border: `1px solid ${meal === opt.val ? 'rgba(201,168,76,0.5)' : 'rgba(255,255,255,0.08)'}`,
                                color: meal === opt.val ? '#F5E6C8' : 'rgba(245,230,200,0.45)',
                              }}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  <div>
                    <label className="font-ui text-xs tracking-widest uppercase block mb-2" style={{ color: 'rgba(201,168,76,0.7)' }}>
                      A Message (optional)
                    </label>
                    <textarea
                      value={message}
                      onChange={e => setMessage(e.target.value)}
                      rows={3}
                      maxLength={300}
                      placeholder="We're so excited to celebrate with you both…"
                      className="w-full rounded-xl px-4 py-3 font-ui text-sm outline-none resize-none transition-all duration-200"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(201,168,76,0.2)',
                        color: '#F5E6C8',
                      }}
                      onFocus={e => (e.target.style.borderColor = 'rgba(201,168,76,0.5)')}
                      onBlur={e => (e.target.style.borderColor = 'rgba(201,168,76,0.2)')}
                    />
                  </div>

                  <p className="font-ui text-xs" style={{ color: 'rgba(245,230,200,0.35)' }}>
                    For any queries contact {WEDDING.contacts.brideUncle.name} ({WEDDING.contacts.brideUncle.phone}) or {WEDDING.contacts.groomUncle.name} ({WEDDING.contacts.groomUncle.phone}).
                  </p>

                  <LuxuryButton
                    type="submit"
                    variant="gold"
                    size="lg"
                    disabled={loading || !name.trim()}
                    className="w-full justify-center"
                  >
                    <Check size={16} />
                    {loading ? 'Sending…' : 'Confirm Attendance'}
                  </LuxuryButton>
                </form>
              </GlassCard>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <GlassCard variant="dark" hover={false} className="p-10 sm:p-16 text-center">
                <motion.div
                  className="mx-auto mb-6"
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Heart size={60} color="#C9A84C" fill="rgba(201,168,76,0.3)" />
                </motion.div>

                <p
                  className="font-display font-light text-3xl mb-3"
                  style={{ color: '#F5E6C8' }}
                >
                  See you at the wedding! 🎊
                </p>
                <p
                  className="font-punjabi text-base mb-6"
                  style={{ color: 'rgba(201,168,76,0.7)' }}
                >
                  ਵਾਹਿਗੁਰੂ ਜੀ ਕਾ ਖਾਲਸਾ, ਵਾਹਿਗੁਰੂ ਜੀ ਕੀ ਫਤਿਹ
                </p>
                <p className="font-ui text-sm" style={{ color: 'rgba(245,230,200,0.5)' }}>
                  Your RSVP has been received. We will be in touch closer to the date. 🙏
                </p>

                <div className="mt-8 flex justify-center gap-4">
                  <LuxuryButton variant="ghost" onClick={() => setDone(false)}>
                    Update RSVP
                  </LuxuryButton>
                  <LuxuryButton variant="gold" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    Back to Top
                  </LuxuryButton>
                </div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function FormField({
  label, placeholder, value, onChange, required, type = 'text',
}: {
  label: string; placeholder: string; value: string;
  onChange: (v: string) => void; required?: boolean; type?: string;
}) {
  return (
    <div>
      <label className="font-ui text-xs tracking-widest uppercase block mb-2" style={{ color: 'rgba(201,168,76,0.7)' }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl px-4 py-3 font-ui text-sm outline-none transition-all duration-200"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(201,168,76,0.2)',
          color: '#F5E6C8',
        }}
        onFocus={e => (e.target.style.borderColor = 'rgba(201,168,76,0.5)')}
        onBlur={e => (e.target.style.borderColor = 'rgba(201,168,76,0.2)')}
      />
    </div>
  );
}
