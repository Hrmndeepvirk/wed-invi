export interface WeddingEvent {
  id: string;
  name: string;
  namePunjabi: string;
  date: string;
  time: string;
  venue: string;
  venueAddress: string;
  dressCode: string;
  description: string;
  icon: string;
  color: string;
  mapsUrl?: string;
}

export interface FamilyMember {
  name: string;
  namePunjabi?: string;
  relation: string;
  isDeceased?: boolean;
  photo?: string;
}

export interface StoryChapter {
  id: string;
  year: string;
  title: string;
  description: string;
  icon: string;
}

export interface GuestbookEntry {
  id?: string;
  name: string;
  message: string;
  emoji: string;
  createdAt: Date | string;
}

export interface RSVPEntry {
  id?: string;
  name: string;
  email?: string;
  phone: string;
  attending: 'yes' | 'no' | 'maybe';
  guests: number;
  mealPreference: 'veg' | 'veg-only';
  message?: string;
  createdAt: Date | string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  alt: string;
  category?: string;
}

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}
