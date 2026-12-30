// All invitation content lives here.
export const wedding = {
  groom: { name: 'Kishan', fullName: 'Kishan Kasaudhan', parents: 'Uma Devi & Pawan Kasaudhan' },
  bride: { name: 'Kashish', fullName: 'Kashish Kasaudhan', parents: 'Meena Devi & Suresh Kasaudhan' },
  monogram: 'K & K',

  shloka: '॥ श्री गणेशाय नमः ॥',
  ganeshImage: '/images/ganesh-idol-TubyYjSJ.webp',
  heroBackground: '/images/hero-bg.webp',
  inviteText: 'We solicit your gracious presence on the auspicious occasion of the wedding celebration of',

  date: { day: '31', month: 'Jan', year: '2027' },

  // Put photos in public/images/moments and list them here.
  moments: [1, 2, 3, 4, 5].map((n) => `/images/moments/moment-${n}.png`),
  hashtag: '#KishuKiDishu',

  events: [
    {
      art: 'engagement',
      image: '/images/events/web002-engagement-ring-ceremony.jpg',
      title: 'Engagement',
      date: '2027-01-18',
      time: '6:00 PM onwards',
      venue: 'Nanpara',
      note: 'Join us as two hearts exchange rings and a promise for life.',
    },
    {
      art: 'mehendi',
      image: '/images/events/web002-mehndi-e011e426b6.webp',
      title: 'Mehendi',
      date: '2027-01-29',
      time: '6:00 PM onwards',
      venue: 'Home',
      note: 'An evening of henna, songs and laughter with family.',
    },
    {
      art: 'haldi',
      image: '/images/events/haldi.webp',
      title: 'Haldi',
      date: '2027-01-30',
      time: '6:00 PM onwards',
      venue: 'Home',
      note: 'Come dressed in yellow for a joyful, turmeric-filled celebration.',
    },
    {
      art: 'baraat',
      image: '/images/events/web002-baraat.jpg',
      title: 'Baraat',
      date: '2027-01-31',
      time: '7:00 PM onwards',
      venue: 'Home to Main Gate, M.M Marriage Lawn',
      note: 'Dance along with the groom to the beat of the dhol.',
    },
    {
      art: 'vivaah',
      image: '/images/events/web002-wedding-pheras.jpg',
      title: 'Vivaah',
      date: '2027-02-01',
      time: '5:00 AM onwards',
      venue: 'M.M Marriage Lawn',
      note: 'Bless the couple as they take their seven sacred vows.',
    },
    {
      art: 'vidai',
      image: '/images/events/web002-vidaai.jpg',
      title: 'Vidai',
      date: '2027-02-01',
      time: '9:00 AM onwards',
      venue: 'M.M Marriage Lawn',
      note: 'A tender farewell, wrapped in love and blessings.',
    },
  ],

  presenceTitle: 'Awaiting Your Noble Presence',
  presenceQuote: 'Two hearts, one celebration, and it is incomplete without you!',
  familyTitle: 'The Family',
  familyQuote: 'Your love and blessings mean the world to us.',

  venue: {
    name: 'M.M Marriage Lawn',
    address: 'M.M Marriage Lawn, Kaiserganj, Bahraich',
    badge: 'Kaiserganj, Bahraich',
    coords: '27.2577003,81.5494225',
    mapsUrl:
      'https://www.google.com/maps/place/MM+Marriage+Lawn/@27.2577003,81.5468476,17z/data=!3m1!4b1!4m6!3m5!1s0x39999f99c9041d29:0x37ad6b554f487039!8m2!3d27.2577003!4d81.5494225!16s%2Fg%2F11rslbtnwy',
  },

  footer: '31 January 2027 · M.M Marriage Lawn, Kaiserganj',

  // Optional: path to an MP3 in public/, e.g. '/music/song.mp3'. Empty hides the music button.
  music: '/music/bg-music.mp3',
}
