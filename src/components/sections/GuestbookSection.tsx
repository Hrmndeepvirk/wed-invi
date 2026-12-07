'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Heart } from 'lucide-react';
import { useGuestbook } from '@/hooks/useFirestore';
import SectionHeader from '@/components/ui/SectionHeader';
import GlassCard from '@/components/ui/GlassCard';
import LuxuryButton from '@/components/ui/LuxuryButton';
import type { GuestbookEntry } from '@/types';
import toast from 'react-hot-toast';

const EMOJIS = ['❤️', '🌸', '💍', '🙏', '✨', '💐', '🎊', '🕊️', '🌹', '💫', '🎉', '🪷'];

const SAMPLE_ENTRIES: GuestbookEntry[] = [
  { id: '1', name: 'Gurpreet & Family', message: 'Waheguru bless this beautiful union! Wishing you both a lifetime of love, laughter and Waheguru\'s endless grace. 🙏', emoji: '🙏', createdAt: new Date() },
  { id: '2', name: 'Navneet Kaur', message: 'Simran, you are a dream bride! Harman, you are the luckiest man alive. Congratulations to both families! ❤️', emoji: '❤️', createdAt: new Date() },
  { id: '3', name: 'Amrit Singh', message: 'May your home always be filled with love, prosperity, and the sound of Waheguru\'s kirtan. Chardi Kala always! ✨', emoji: '✨', createdAt: new Date() },
];

function WishCard({ entry, delay }: { entry: GuestbookEntry; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <GlassCard className="p-5">
        <div className="flex items-start gap-3">
          <span className="text-2xl flex-shrink-0">{entry.emoji}</span>
          <div>
            <p
              className="font-ui font-medium text-sm mb-1"
              style={{ color: '#C9A84C' }}
            >
              {entry.name}
            </p>
            <p
              className="font-ui font-light text-sm leading-relaxed"
              style={{ color: 'rgba(245,230,200,0.7)' }}
            >
              {entry.message}
            </p>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export default function GuestbookSection() {
  const [name, setName]       = useState('');
  const [message, setMessage] = useState('');
  const [emoji, setEmoji]     = useState('❤️');
  const [entries, setEntries] = useState<GuestbookEntry[]>(SAMPLE_ENTRIES);
  const [submitted, setSubmitted] = useState(false);

  const { addEntry, fetchEntries, loading } = useGuestbook();

  useEffect(() => {
    fetchEntries(12).then(data => {
      if (data.length > 0) setEntries(data);
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const ok = await addEntry({ name, message, emoji });
    if (ok) {
      const newEntry: GuestbookEntry = {
        id: Date.now().toString(),
        name, message, emoji,
        createdAt: new Date(),
      };
      setEntries(prev => [newEntry, ...prev]);
      setName('');
      setMessage('');
      setEmoji('❤️');
      setSubmitted(true);
      toast.success('Your blessing has been added! 🙏', {
        style: {
          background: 'rgba(10,5,2,0.95)',
          color: '#F5E6C8',
          border: '1px solid rgba(201,168,76,0.3)',
          backdropFilter: 'blur(20px)',
        },
      });
      setTimeout(() => setSubmitted(false), 3000);
    } else {
      // Optimistic add even if Firebase isn't configured yet
      const newEntry: GuestbookEntry = {
        id: Date.now().toString(),
        name, message, emoji,
        createdAt: new Date(),
      };
      setEntries(prev => [newEntry, ...prev]);
      setName('');
      setMessage('');
      setEmoji('❤️');
      setSubmitted(true);
      toast.success('Your blessing has been added! 🙏', {
        style: {
          background: 'rgba(10,5,2,0.95)',
          color: '#F5E6C8',
          border: '1px solid rgba(201,168,76,0.3)',
        },
      });
    }
  };

  return (
    <section id="guestbook" className="relative section-padding overflow-hidden">
      <div
        className="absolute right-1/4 top-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(183,110,121,0.1) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        <SectionHeader
          punjabi="ਮਿਹਰਬਾਨੀ ਦੀਆਂ ਦੁਆਵਾਂ"
          title="Guest Book"
          subtitle="Leave your blessings, wishes, and love for the couple. Your words become part of their forever story."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <GlassCard variant="dark" hover={false} className="p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div>
                      <label className="font-ui text-xs tracking-widest uppercase block mb-2" style={{ color: 'rgba(201,168,76,0.7)' }}>
                        Your Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        required
                        placeholder="Gurpreet Singh"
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

                    <div>
                      <label className="font-ui text-xs tracking-widest uppercase block mb-2" style={{ color: 'rgba(201,168,76,0.7)' }}>
                        Your Blessing
                      </label>
                      <textarea
                        value={message}
                        onChange={e => setMessage(e.target.value)}
                        required
                        rows={4}
                        maxLength={500}
                        placeholder="Wishing the couple a lifetime of love and Waheguru's grace..."
                        className="w-full rounded-xl px-4 py-3 font-ui text-sm outline-none resize-none transition-all duration-200"
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(201,168,76,0.2)',
                          color: '#F5E6C8',
                        }}
                        onFocus={e => (e.target.style.borderColor = 'rgba(201,168,76,0.5)')}
                        onBlur={e => (e.target.style.borderColor = 'rgba(201,168,76,0.2)')}
                      />
                      <p className="font-ui text-xs mt-1 text-right" style={{ color: 'rgba(245,230,200,0.3)' }}>
                        {message.length}/500
                      </p>
                    </div>

                    <div>
                      <label className="font-ui text-xs tracking-widest uppercase block mb-2" style={{ color: 'rgba(201,168,76,0.7)' }}>
                        Choose an Emoji
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {EMOJIS.map(e => (
                          <button
                            key={e}
                            type="button"
                            onClick={() => setEmoji(e)}
                            className="w-10 h-10 rounded-xl text-lg transition-all duration-200 flex items-center justify-center"
                            style={{
                              background: emoji === e ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.04)',
                              border: `1px solid ${emoji === e ? 'rgba(201,168,76,0.5)' : 'rgba(255,255,255,0.08)'}`,
                              transform: emoji === e ? 'scale(1.15)' : 'scale(1)',
                            }}
                          >
                            {e}
                          </button>
                        ))}
                      </div>
                    </div>

                    <LuxuryButton
                      type="submit"
                      variant="gold"
                      size="md"
                      disabled={loading || !name.trim() || !message.trim()}
                      className="w-full justify-center"
                    >
                      <Send size={14} />
                      {loading ? 'Sending…' : 'Send My Blessing'}
                    </LuxuryButton>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 gap-4"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1.5, repeat: 2 }}
                    >
                      <Heart size={48} color="#C9A84C" fill="#C9A84C" />
                    </motion.div>
                    <p className="font-display font-light text-2xl text-center" style={{ color: '#F5E6C8' }}>
                      Thank you for your blessing!
                    </p>
                    <p className="font-ui text-sm text-center" style={{ color: 'rgba(245,230,200,0.55)' }}>
                      Waheguru Ji bless you too. 🙏
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4 max-h-[600px] overflow-y-auto pr-2"
            style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(201,168,76,0.3) transparent' }}
          >
            <AnimatePresence>
              {entries.map((entry, i) => (
                <WishCard key={entry.id} entry={entry} delay={i * 0.06} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
