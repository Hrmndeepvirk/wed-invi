'use client';
import { useState } from 'react';
import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  limit,
  serverTimestamp,
  type DocumentData,
} from 'firebase/firestore';
import { db } from '@/config/firebase';
import type { GuestbookEntry, RSVPEntry } from '@/types';

export function useGuestbook() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addEntry = async (entry: Omit<GuestbookEntry, 'id' | 'createdAt'>): Promise<boolean> => {
    if (!db) { setError('Firebase not configured'); return false; }
    setLoading(true);
    setError(null);
    try {
      await addDoc(collection(db, 'guestbook'), {
        ...entry,
        createdAt: serverTimestamp(),
      });
      return true;
    } catch (e) {
      setError('Failed to save. Please try again.');
      console.error(e);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const fetchEntries = async (count = 20): Promise<GuestbookEntry[]> => {
    if (!db) return [];
    try {
      const q = query(collection(db, 'guestbook'), orderBy('createdAt', 'desc'), limit(count));
      const snap = await getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...(d.data() as DocumentData) } as GuestbookEntry));
    } catch {
      return [];
    }
  };

  return { addEntry, fetchEntries, loading, error };
}

export function useRSVP() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submitRSVP = async (entry: Omit<RSVPEntry, 'id' | 'createdAt'>): Promise<boolean> => {
    if (!db) { setError('Firebase not configured'); return false; }
    setLoading(true);
    setError(null);
    try {
      await addDoc(collection(db, 'rsvp'), {
        ...entry,
        createdAt: serverTimestamp(),
      });
      return true;
    } catch (e) {
      setError('Failed to submit RSVP. Please try again.');
      console.error(e);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const fetchAll = async (): Promise<RSVPEntry[]> => {
    if (!db) return [];
    try {
      const q = query(collection(db, 'rsvp'), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...(d.data() as DocumentData) } as RSVPEntry));
    } catch {
      return [];
    }
  };

  return { submitRSVP, fetchAll, loading, error };
}