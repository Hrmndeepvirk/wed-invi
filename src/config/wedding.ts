import type { WeddingEvent, FamilyMember, StoryChapter } from '@/types';


export const WEDDING = {
  bride: {
    firstName: 'Simran',
    lastName: 'Kaur',
    fullName: 'Simran Kaur',
    namePunjabi: 'ਸਿਮਰਨ ਕੌਰ',
    photo: '/images/bride.jpg',
  },
  groom: {
    firstName: 'Harman',
    lastName: 'Singh',
    fullName: 'Harman Singh',
    namePunjabi: 'ਹਰਮਨ ਸਿੰਘ',
    photo: '/images/groom.jpg',
  },
  couplePhoto: '/images/couple.jpg',
  hashtag: '#SimranWedHarman2026',

  weddingDate: new Date('2027-01-25T10:30:00'),
  weddingDateString: 'Monday, 25th January 2027',
  weddingDatePunjabi: 'ਸੋਮਵਾਰ, ੨੫ ਜਨਵਰੀ ੨੦੨੭',

  brideFamily: {
    father: 'S. Gurpreet Singh Bhatia',
    mother: 'Mrs. Harjinder Kaur Bhatia',
    paternalGrandfather: 'Late S. Baldev Singh Bhatia',
    paternalGrandmother: 'Late Mrs. Surjit Kaur Bhatia',
    maternalGrandfather: 'Late S. Amrik Singh',
    maternalGrandmother: 'Late Mrs. Gurpreet Kaur',
  },

  groomFamily: {
    father: 'S. Rajinder Singh Gill',
    mother: 'Mrs. Paramjit Kaur Gill',
    paternalGrandfather: 'Late S. Bhagat Singh Gill',
    paternalGrandmother: 'Late Mrs. Gurdev Kaur Gill',
    maternalGrandfather: 'Late S. Harbhajan Singh',
    maternalGrandmother: 'Mrs. Jaswant Kaur',
  },

  venues: {
    ceremony: {
      name: 'Gurdwara Sri Guru Singh Sabha',
      address: 'Sector 28-B, Chandigarh, Punjab 160028',
      mapsUrl: 'https://maps.google.com/?q=Gurdwara+Sri+Guru+Singh+Sabha+Chandigarh',
      mapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3429.!2d76.7!3d30.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDQyJzAwLjAiTiA3NsKwNDInMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890!5m2!1sen!2sin',
    },
    reception: {
      name: 'The Grand Palace Convention Centre',
      address: 'Industrial Area, Phase I, Chandigarh, Punjab 160002',
      mapsUrl: 'https://maps.google.com/?q=Grand+Palace+Convention+Centre+Chandigarh',
    },
    parking: 'Ample parking available at both venues. Valet service available at Reception.',
    hotels: [
      { name: 'JW Marriott Chandigarh', distance: '2.5 km' },
      { name: 'Hyatt Regency Chandigarh', distance: '3 km' },
      { name: 'Hotel Mountview', distance: '4 km' },
    ],
  },

  contacts: {
    brideUncle: { name: 'Sandeep Bhatia', phone: '+91 98765 43210' },
    groomUncle: { name: 'Surinder Gill', phone: '+91 98765 43211' },
    coordinator: { name: 'Wedding Coordinator', phone: '+91 98765 43212' },
  },

  dressCode: {
    anandKaraj: 'Traditional Indian Attire. Cover head with dupatta / chunni. Remove footwear before entering Gurdwara.',
    reception: 'Cocktail / Formal Indian Attire. Theme: Champagne Gold & Ivory.',
    sangeet: 'Semi-Formal / Colourful Traditional Attire.',
    mehendi: 'Casual / Festive Attire. Bright colours recommended.',
  },

  music: {
    url: '/audio/background.mp3',
    fallbackUrl: '',
  },
};


export const EVENTS: WeddingEvent[] = [
  {
    id: 'roka',
    name: 'Roka Ceremony',
    namePunjabi: 'ਰੋਕਾ ਰਸਮ',
    date: 'Saturday, 16th January 2027',
    time: '11:00 AM',
    venue: 'Bhatia Residence',
    venueAddress: 'Sector 15, Chandigarh',
    dressCode: 'Traditional Punjabi Attire',
    description: 'The sacred Roka ceremony marks the formal engagement where both families come together to bless the couple and formalise the union.',
    icon: '💍',
    color: 'from-amber-900/40 to-gold-dark/30',
  },
  {
    id: 'mehendi',
    name: 'Mehendi Night',
    namePunjabi: 'ਮਹਿੰਦੀ ਰਾਤ',
    date: 'Friday, 22nd January 2027',
    time: '4:00 PM Onwards',
    venue: 'Bhatia Farmhouse',
    venueAddress: 'Village Manimajra, Chandigarh',
    dressCode: 'Bright Festive Attire',
    description: 'Celebrate with intricate mehendi patterns, folk songs, and joyful dance as the bride is adorned with henna designs.',
    icon: '🌿',
    color: 'from-emerald-900/40 to-emerald-800/20',
  },
  {
    id: 'sangeet',
    name: 'Sangeet Ceremony',
    namePunjabi: 'ਸੰਗੀਤ',
    date: 'Saturday, 23rd January 2027',
    time: '7:00 PM Onwards',
    venue: 'The Grand Palace Convention Centre',
    venueAddress: 'Industrial Area Phase I, Chandigarh',
    dressCode: 'Semi-Formal / Colourful Traditional',
    description: 'An evening of music, dance, and celebration. Watch as both families compete in dances, ghidda, and bhangra performances.',
    icon: '🎶',
    color: 'from-purple-900/40 to-purple-800/20',
  },
  {
    id: 'haldi',
    name: 'Haldi Ceremony',
    namePunjabi: 'ਹਲਦੀ',
    date: 'Sunday, 24th January 2027',
    time: '10:00 AM',
    venue: 'Bhatia Residence',
    venueAddress: 'Sector 15, Chandigarh',
    dressCode: 'Old Yellow Clothes (you will get messy!)',
    description: 'A vibrant and joyful ceremony where the bride is blessed with turmeric paste, symbolising purity and prosperity.',
    icon: '🌼',
    color: 'from-yellow-900/40 to-yellow-800/20',
  },
  {
    id: 'milni',
    name: 'Milni & Anand Karaj',
    namePunjabi: 'ਮਿਲਣੀ ਅਤੇ ਆਨੰਦ ਕਾਰਜ',
    date: 'Monday, 25th January 2027',
    time: 'Milni: 9:00 AM | Anand Karaj: 10:30 AM',
    venue: 'Gurdwara Sri Guru Singh Sabha',
    venueAddress: 'Sector 28-B, Chandigarh',
    dressCode: 'Traditional Indian Attire. Cover head. No footwear inside Gurdwara.',
    description: 'The sacred Anand Karaj — the Sikh wedding ceremony. The couple walks around the Guru Granth Sahib Ji four times, completing the Lavan (marriage vows). A divine and spiritually profound ceremony.',
    icon: '🙏',
    color: 'from-gold-dark/40 to-gold/20',
    mapsUrl: 'https://maps.google.com/?q=Gurdwara+Sri+Guru+Singh+Sabha+Chandigarh',
  },
  {
    id: 'reception',
    name: 'Reception',
    namePunjabi: 'ਰਿਸੈਪਸ਼ਨ',
    date: 'Monday, 25th January 2027',
    time: '7:00 PM Onwards',
    venue: 'The Grand Palace Convention Centre',
    venueAddress: 'Industrial Area Phase I, Chandigarh',
    dressCode: 'Cocktail / Formal Indian Attire. Theme: Champagne Gold & Ivory.',
    description: 'Join us for a grand evening reception with dinner, live music, and dancing as we celebrate the newlyweds into the night.',
    icon: '🥂',
    color: 'from-rose-900/40 to-rose-800/20',
    mapsUrl: 'https://maps.google.com/?q=Grand+Palace+Convention+Centre+Chandigarh',
  },
];


export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'first-meeting',
    year: '2021',
    title: 'First Meeting',
    description: 'A chance encounter at a mutual friend\'s gathering in Chandigarh. Little did they know, this moment would change everything.',
    icon: '✨',
  },
  {
    id: 'friendship',
    year: '2022',
    title: 'Growing Friendship',
    description: 'Late-night phone calls, long drives on the Chandigarh-Shimla highway, and countless cups of chai. A friendship bloomed into something deeper.',
    icon: '🌸',
  },
  {
    id: 'families-met',
    year: '2023',
    title: 'Families United',
    description: 'With Waheguru\'s blessings, both families met and embraced the idea of a beautiful future together. The love was real — and it was forever.',
    icon: '🏡',
  },
  {
    id: 'roka',
    year: '2024',
    title: 'The Promise',
    description: 'A formal Roka ceremony sealed their commitment. Surrounded by family, prayers, and flowers — a promise was made: always and forever.',
    icon: '💍',
  },
  {
    id: 'wedding',
    year: '2026',
    title: 'Forever Begins',
    description: 'On this blessed December morning, two souls become one under the divine presence of Sri Guru Granth Sahib Ji. A new chapter begins.',
    icon: '🪷',
  },
];


export const BRIDE_FAMILY: FamilyMember[] = [
  { name: 'S. Gurpreet Singh Bhatia', namePunjabi: 'ਗੁਰਪ੍ਰੀਤ ਸਿੰਘ ਭਾਟੀਆ', relation: 'Father' },
  { name: 'Mrs. Harjinder Kaur Bhatia', namePunjabi: 'ਹਰਜਿੰਦਰ ਕੌਰ ਭਾਟੀਆ', relation: 'Mother' },
  { name: 'Late S. Baldev Singh Bhatia', relation: 'Paternal Grandfather', isDeceased: true },
  { name: 'Late Mrs. Surjit Kaur Bhatia', relation: 'Paternal Grandmother', isDeceased: true },
  { name: 'Manpreet Singh Bhatia', relation: 'Brother' },
  { name: 'Mrs. Navneet Kaur', relation: 'Bhabhi' },
];

export const GROOM_FAMILY: FamilyMember[] = [
  { name: 'S. Rajinder Singh Gill', namePunjabi: 'ਰਾਜਿੰਦਰ ਸਿੰਘ ਗਿੱਲ', relation: 'Father' },
  { name: 'Mrs. Paramjit Kaur Gill', namePunjabi: 'ਪਰਮਜੀਤ ਕੌਰ ਗਿੱਲ', relation: 'Mother' },
  { name: 'Late S. Bhagat Singh Gill', relation: 'Paternal Grandfather', isDeceased: true },
  { name: 'Late Mrs. Gurdev Kaur Gill', relation: 'Paternal Grandmother', isDeceased: true },
  { name: 'Jaspreet Kaur Gill', relation: 'Sister' },
  { name: 'Amanpreet Singh', relation: 'Jeeja Ji' },
];


export const BLESSINGS = [
  {
    gurmukhi: 'ਆਨੰਦੁ ਭਇਆ ਮੇਰੀ ਮਾਏ ਸਤਿਗੁਰੂ ਮੈ ਪਾਇਆ ॥',
    transliteration: 'Aanand Bha-i-aa Meri Maa-ay Satguru Mai Paa-i-aa',
    translation: 'I am in ecstasy, O my mother, for I have found my True Guru.',
    source: 'Anand Sahib — Guru Amar Das Ji, Raag Ramkali',
  },
  {
    gurmukhi: 'ਹਰਿ ਜੋੜਿ ਜੋੜਿ ਵਿਛੋੜੇ ਕੀਤੇ ਫਿਰਿ ਆਪੇ ਆਣਿ ਮਿਲਾਇਆ ॥',
    transliteration: 'Har Jorh Jorh Vichhode Keete Fir Aape Aan Milaaiaa',
    translation: 'The Lord Himself brought them together; He united those He had kept apart.',
    source: 'Sri Guru Granth Sahib Ji',
  },
  {
    gurmukhi: 'ਵਾਹਿਗੁਰੂ ਵਾਹਿਗੁਰੂ ਵਾਹਿਗੁਰੂ ਵਾਹਿ ਜੀਉ ॥',
    transliteration: 'Waheguru Waheguru Waheguru Wahi Jio',
    translation: 'Wondrous Lord, Wondrous Lord, Wondrous Lord — O Wondrous One!',
    source: 'Sri Guru Granth Sahib Ji',
  },
  {
    gurmukhi: 'ਸਫਲੁ ਸੁ ਵੇਲਾ ਜਿਤੁ ਪ੍ਰਭੁ ਚਿਤੁ ਆਵੈ ॥',
    transliteration: 'Safal Su Vela Jit Prabh Chit Aavai',
    translation: 'Fruitful is that moment when God is remembered.',
    source: 'Sri Guru Granth Sahib Ji',
  },
];