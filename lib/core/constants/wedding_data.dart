
final class WeddingConfig {
  static const brideName          = 'Simran Kaur';
  static const brideNamePunjabi   = 'ਸਿਮਰਨ ਕੌਰ';
  static const brideFirst         = 'Simran';
  static const groomName          = 'Harman Singh';
  static const groomNamePunjabi   = 'ਹਰਮਨ ਸਿੰਘ';
  static const groomFirst         = 'Harman';
  static const hashtag            = '#SimranWedHarman2026';

  static final weddingDate   = DateTime(2027, 1, 25, 10, 30);
  static const weddingDateStr       = 'Monday, 25th January 2027';
  static const weddingDatePunjabi   = 'ਸੋਮਵਾਰ, ੨੫ ਜਨਵਰੀ ੨੦੨੭';

  static const groomFather      = 'S. Rajinder Singh Gill';
  static const groomMother      = 'Mrs. Paramjit Kaur Gill';
  static const groomPatGrandFa  = 'Late S. Bhagat Singh Gill';
  static const groomPatGrandMo  = 'Late Mrs. Gurdev Kaur Gill';

  static const brideFather      = 'S. Gurpreet Singh Bhatia';
  static const brideMother      = 'Mrs. Harjinder Kaur Bhatia';
  static const bridePatGrandFa  = 'Late S. Baldev Singh Bhatia';
  static const bridePatGrandMo  = 'Late Mrs. Surjit Kaur Bhatia';

  static const ceremonyVenue    = 'Gurdwara Sri Guru Singh Sabha';
  static const ceremonyAddress  = 'Sector 28-B, Chandigarh, Punjab 160028';
  static const ceremonyMaps     = 'https://maps.google.com/?q=Gurdwara+Sri+Guru+Singh+Sabha+Chandigarh';
  static const receptionVenue   = 'The Grand Palace Convention Centre';
  static const receptionAddress = 'Industrial Area Phase I, Chandigarh, Punjab 160002';
  static const receptionMaps    = 'https://maps.google.com/?q=Grand+Palace+Convention+Centre+Chandigarh';
  static const parkingInfo      = 'Ample parking at both venues. Valet service at Reception.';

  static const contact1Name  = 'Sandeep Bhatia';
  static const contact1Phone = '+91 98765 43210';
  static const contact2Name  = 'Surinder Gill';
  static const contact2Phone = '+91 98765 43211';

  static const hotels = [
    ('JW Marriott Chandigarh',    '2.5 km'),
    ('Hyatt Regency Chandigarh',  '3 km'),
    ('Hotel Mountview',            '4 km'),
  ];

  static const adminPassword = 'waheguru2026';

  static const musicAsset = 'assets/audio/background.mp3';
}

class WeddingEvent {
  const WeddingEvent({
    required this.id,
    required this.name,
    required this.namePunjabi,
    required this.date,
    required this.time,
    required this.venue,
    required this.venueAddress,
    required this.dressCode,
    required this.description,
    required this.icon,
    this.mapsUrl,
  });

  final String id, name, namePunjabi, date, time, venue, venueAddress;
  final String dressCode, description, icon;
  final String? mapsUrl;
}

const kEvents = <WeddingEvent>[
  WeddingEvent(
    id: 'roka',
    name: 'Roka Ceremony',
    namePunjabi: 'ਰੋਕਾ ਰਸਮ',
    date: 'Saturday, 16th January 2027',
    time: '11:00 AM',
    venue: 'Bhatia Residence',
    venueAddress: 'Sector 15, Chandigarh',
    dressCode: 'Traditional Punjabi Attire',
    description: 'The sacred Roka ceremony marks the formal engagement where both families bless the couple and formalise the union.',
    icon: '💍',
  ),
  WeddingEvent(
    id: 'mehendi',
    name: 'Mehendi Night',
    namePunjabi: 'ਮਹਿੰਦੀ ਰਾਤ',
    date: 'Friday, 22nd January 2027',
    time: '4:00 PM Onwards',
    venue: 'Bhatia Farmhouse',
    venueAddress: 'Village Manimajra, Chandigarh',
    dressCode: 'Bright Festive Attire',
    description: 'Celebrate with intricate mehendi patterns, folk songs, and joyful dance as the bride is adorned with henna.',
    icon: '🌿',
  ),
  WeddingEvent(
    id: 'sangeet',
    name: 'Sangeet Night',
    namePunjabi: 'ਸੰਗੀਤ',
    date: 'Saturday, 23rd January 2027',
    time: '7:00 PM Onwards',
    venue: 'The Grand Palace Convention Centre',
    venueAddress: 'Industrial Area Phase I, Chandigarh',
    dressCode: 'Semi-Formal / Colourful Traditional',
    description: 'An evening of music, bhangra, and celebration. Watch as both families compete in ghidda and dance performances.',
    icon: '🎶',
  ),
  WeddingEvent(
    id: 'haldi',
    name: 'Haldi Ceremony',
    namePunjabi: 'ਹਲਦੀ',
    date: 'Sunday, 24th January 2027',
    time: '10:00 AM',
    venue: 'Bhatia Residence',
    venueAddress: 'Sector 15, Chandigarh',
    dressCode: 'Old Clothes — you will get messy!',
    description: 'A vibrant ceremony where the bride is blessed with turmeric paste, symbolising purity and prosperity.',
    icon: '🌼',
  ),
  WeddingEvent(
    id: 'anandkaraj',
    name: 'Milni & Anand Karaj',
    namePunjabi: 'ਮਿਲਣੀ ਅਤੇ ਆਨੰਦ ਕਾਰਜ',
    date: 'Monday, 25th January 2027',
    time: 'Milni: 9:00 AM | Anand Karaj: 10:30 AM',
    venue: 'Gurdwara Sri Guru Singh Sabha',
    venueAddress: 'Sector 28-B, Chandigarh',
    dressCode: 'Traditional Indian Attire. Cover head. No footwear inside.',
    description: 'The sacred Sikh wedding ceremony. The couple walks around Sri Guru Granth Sahib Ji four times, completing the four Lavan. A deeply spiritual union.',
    icon: '🙏',
    mapsUrl: WeddingConfig.ceremonyMaps,
  ),
  WeddingEvent(
    id: 'reception',
    name: 'Grand Reception',
    namePunjabi: 'ਰਿਸੈਪਸ਼ਨ',
    date: 'Monday, 25th January 2027',
    time: '7:00 PM Onwards',
    venue: 'The Grand Palace Convention Centre',
    venueAddress: 'Industrial Area Phase I, Chandigarh',
    dressCode: 'Cocktail / Formal Indian. Theme: Champagne Gold & Ivory.',
    description: 'Join us for a grand evening with dinner, live music, and dancing as we celebrate the newlyweds into the night.',
    icon: '🥂',
    mapsUrl: WeddingConfig.receptionMaps,
  ),
];

class StoryChapter {
  const StoryChapter({
    required this.year,
    required this.title,
    required this.description,
    required this.icon,
  });
  final String year, title, description, icon;
}

const kStoryChapters = <StoryChapter>[
  StoryChapter(year: '2021', icon: '✨', title: 'First Meeting',
      description: 'A chance encounter at a mutual friend\'s gathering in Chandigarh. Little did they know, this moment would change everything.'),
  StoryChapter(year: '2022', icon: '🌸', title: 'Growing Friendship',
      description: 'Late-night calls, long drives on the Chandigarh-Shimla highway, and countless cups of chai. A friendship bloomed into something deeper.'),
  StoryChapter(year: '2023', icon: '🏡', title: 'Families United',
      description: 'With Waheguru\'s blessings, both families met and embraced the idea of a beautiful future together. The love was real — and forever.'),
  StoryChapter(year: '2024', icon: '💍', title: 'The Promise',
      description: 'A formal Roka ceremony sealed the commitment. Surrounded by family, prayers, and flowers — a promise was made: always and forever.'),
  StoryChapter(year: '2026', icon: '🪷', title: 'Forever Begins',
      description: 'On this blessed December morning, two souls become one under the divine presence of Sri Guru Granth Sahib Ji.'),
];

class FamilyMember {
  const FamilyMember({
    required this.name,
    required this.relation,
    this.namePunjabi,
    this.isDeceased = false,
  });
  final String name, relation;
  final String? namePunjabi;
  final bool isDeceased;
}

const kGroomFamily = <FamilyMember>[
  FamilyMember(name: 'S. Rajinder Singh Gill',      namePunjabi: 'ਰਾਜਿੰਦਰ ਸਿੰਘ ਗਿੱਲ', relation: 'Father'),
  FamilyMember(name: 'Mrs. Paramjit Kaur Gill',     namePunjabi: 'ਪਰਮਜੀਤ ਕੌਰ ਗਿੱਲ',   relation: 'Mother'),
  FamilyMember(name: 'Late S. Bhagat Singh Gill',   relation: 'Paternal Grandfather', isDeceased: true),
  FamilyMember(name: 'Late Mrs. Gurdev Kaur Gill',  relation: 'Paternal Grandmother', isDeceased: true),
  FamilyMember(name: 'Jaspreet Kaur Gill',          relation: 'Sister'),
  FamilyMember(name: 'Amanpreet Singh',             relation: 'Jeeja Ji'),
];

const kBrideFamily = <FamilyMember>[
  FamilyMember(name: 'S. Gurpreet Singh Bhatia',    namePunjabi: 'ਗੁਰਪ੍ਰੀਤ ਸਿੰਘ ਭਾਟੀਆ', relation: 'Father'),
  FamilyMember(name: 'Mrs. Harjinder Kaur Bhatia',  namePunjabi: 'ਹਰਜਿੰਦਰ ਕੌਰ ਭਾਟੀਆ',   relation: 'Mother'),
  FamilyMember(name: 'Late S. Baldev Singh Bhatia', relation: 'Paternal Grandfather', isDeceased: true),
  FamilyMember(name: 'Late Mrs. Surjit Kaur Bhatia',relation: 'Paternal Grandmother', isDeceased: true),
  FamilyMember(name: 'Manpreet Singh Bhatia',       relation: 'Brother'),
  FamilyMember(name: 'Mrs. Navneet Kaur',           relation: 'Bhabhi'),
];

class Blessing {
  const Blessing({
    required this.gurmukhi,
    required this.transliteration,
    required this.translation,
    required this.source,
  });
  final String gurmukhi, transliteration, translation, source;
}

const kBlessings = <Blessing>[
  Blessing(
    gurmukhi: 'ਆਨੰਦੁ ਭਇਆ ਮੇਰੀ ਮਾਏ ਸਤਿਗੁਰੂ ਮੈ ਪਾਇਆ ॥',
    transliteration: 'Aanand Bha-i-aa Meri Maa-ay Satguru Mai Paa-i-aa',
    translation: 'I am in ecstasy, O my mother, for I have found my True Guru.',
    source: 'Anand Sahib — Guru Amar Das Ji, Raag Ramkali',
  ),
  Blessing(
    gurmukhi: 'ਵਾਹਿਗੁਰੂ ਵਾਹਿਗੁਰੂ ਵਾਹਿਗੁਰੂ ਵਾਹਿ ਜੀਉ ॥',
    transliteration: 'Waheguru Waheguru Waheguru Wahi Jio',
    translation: 'Wondrous Lord, Wondrous Lord, Wondrous Lord — O Wondrous One!',
    source: 'Sri Guru Granth Sahib Ji',
  ),
  Blessing(
    gurmukhi: 'ਸਫਲੁ ਸੁ ਵੇਲਾ ਜਿਤੁ ਪ੍ਰਭੁ ਚਿਤੁ ਆਵੈ ॥',
    transliteration: 'Safal Su Vela Jit Prabh Chit Aavai',
    translation: 'Fruitful is that moment when God is remembered.',
    source: 'Sri Guru Granth Sahib Ji',
  ),
  Blessing(
    gurmukhi: 'ਹਰਿ ਜੋੜਿ ਜੋੜਿ ਵਿਛੋੜੇ ਕੀਤੇ ਫਿਰਿ ਆਪੇ ਆਣਿ ਮਿਲਾਇਆ ॥',
    transliteration: 'Har Jorh Jorh Vichhode Keete Fir Aape Aan Milaaiaa',
    translation: 'The Lord Himself brought them together; He united those He had kept apart.',
    source: 'Sri Guru Granth Sahib Ji',
  ),
];
