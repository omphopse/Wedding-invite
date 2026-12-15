export interface WeddingEvent {
  id: 'haldi' | 'vivah';
  title: string;
  marathiTitle: string;
  subtitle: string;
  dateDisplay: string;
  dayDisplay: string;
  timeDisplay: string;
  venueName: string;
  venueAddress: string[];
  description: string;
  theme: 'haldi' | 'vivah';
  calendarStartISO: string;
  calendarEndISO: string;
  calendarStartUTC: string;
  calendarEndUTC: string;
}

export const WEDDING_DETAILS = {
  groom: 'Gaurav Phopse',
  bride: 'Sadhan Pale',
  coupleShort: 'Gaurav & Sadhan',
  monogram: 'G & S',
  families: {
    groomFamily: 'PHOPSE FAMILY',
    brideFamily: 'PALE FAMILY',
    combined: 'Phopse Family & Pale Family',
  },
  venue: {
    name: 'SIDDHIVINAYAK LAWNS',
    shortLocation: 'Rayate',
    addressLines: [
      'OPPOSITE JIO PETROL PUMP,',
      'VINCHUR-YEOLA ROAD,',
      'RAYATE.',
    ],
    fullAddress:
      'Siddhivinayak Lawns, Opposite Jio Petrol Pump, Vinchur-Yeola Road, Rayate',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=20.0466394%2C74.4288404',
    googleMapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1810.6011516881579!2d74.4288404!3d20.0466394!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdc399433bf901d%3A0x768848e51d0b3103!2zU2hyaSBTaWRkaGl2aW5heWFrIExhd25zIOCktuCljeCksOClgCDgpLjgpL_gpKbgpY3gpKfgpL_gpLXgpL_gpKjgpL7gpK_gpJUg4KSy4KWJ4KSo4KWN4KS4!5e1!3m2!1sen!2sin!4v1797328402564!5m2!1sen!2sin',
  },
  weddingDateDisplay: '19 December 2026',
  weddingTimeDisplay: '12:35 PM',
  shloka: {
    heading: '॥ श्री गणेशाय नमः ॥',
    lines: [
      'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।',
      'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥',
    ],
    meaning:
      'O Lord Ganesha of curved trunk and radiant form, bless this auspicious union with grace and remove every obstacle.',
  },
  closingMarathi: 'आपली उपस्थिती हीच आमच्यासाठी अनमोल भेट!',
  closingEnglish: 'Your presence is the most precious gift.',
} as const;

export const CELEBRATION_EVENTS: WeddingEvent[] = [
  {
    id: 'haldi',
    title: 'HALDI',
    marathiTitle: 'हळदी समारंभ',
    subtitle: 'An Evening of Turmeric, Marigolds & Blessings',
    dateDisplay: '18 December 2026',
    dayDisplay: 'Friday',
    timeDisplay: '7:00 PM',
    venueName: 'SIDDHIVINAYAK LAWNS',
    venueAddress: [
      'Opposite Jio Petrol Pump,',
      'Vinchur-Yeola Road, Rayate.',
    ],
    description:
      'Golden turmeric, fragrant marigold garlands, and heartfelt folk melodies as we begin the auspicious celebrations.',
    theme: 'haldi',
    // 18 Dec 2026 19:00 IST (UTC+5:30) = 13:30 UTC
    calendarStartISO: '2026-12-18T19:00:00+05:30',
    calendarEndISO: '2026-12-18T22:00:00+05:30',
    calendarStartUTC: '20261218T133000Z',
    calendarEndUTC: '20261218T163000Z',
  },
  {
    id: 'vivah',
    title: 'SHUBH VIVAH',
    marathiTitle: 'शुभ विवाह',
    subtitle: 'The Sacred Maharashtrian Wedding Ceremony',
    dateDisplay: '19 December 2026',
    dayDisplay: 'Saturday',
    timeDisplay: '12:35 PM',
    venueName: 'SIDDHIVINAYAK LAWNS',
    venueAddress: [
      'Opposite Jio Petrol Pump,',
      'Vinchur-Yeola Road, Rayate.',
    ],
    description:
      'Antarpat, Mangalashtak, Saptapadi, and timeless blessings as Gaurav Phopse and Sadhan Pale unite in sacred marriage.',
    theme: 'vivah',
    // 19 Dec 2026 12:35 IST (UTC+5:30) = 07:05 UTC; 4h duration
    calendarStartISO: '2026-12-19T12:35:00+05:30',
    calendarEndISO: '2026-12-19T16:35:00+05:30',
    calendarStartUTC: '20261219T070500Z',
    calendarEndUTC: '20261219T110500Z',
  },
];
