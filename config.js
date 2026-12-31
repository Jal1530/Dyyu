/* ==========================================================================
   A Little World for You — Central Editable Configuration
   Edit names, letter, photos, captions, voice note & music right here!
   ========================================================================== */

window.SITE_CONFIG = {
  siteTitle: 'A Little World for You',
  tagline: 'A new year, a thousand new memories, and one person I want beside me.',
  year: '2027',

  lock: {
    enabled: true,
    code: '1530',
    hint: 'Solace + Mine birthdate',
  },

  girlfriend: {
    name: 'Diya',
    nickname: 'Mine💗',
  },
  boyfriend: {
    name: 'Jal',
    nickname: 'Solace✨',
  },

  audio: {
    // Replace with any local MP3 file if you like (music is ON by default).
    backgroundMusic: 'assets/audio/background-music.mp3',
    backgroundLabel: 'Midnight 2027 Waltz',
  },

  // Exact personal New Year letter
  letter: {
    salutation: 'To My Favourite Person ❤️',
    opening: 'Heyyy My Love! 🥹❤️',
    paragraphs: [
      'Happiest New Year, meri jaan!',
      'Pata hai, ek aur saal start ho gaya, and I just wanted to make this little surprise for you because you deserve something special.',
      'Sabse pehle, thank you for being a part of my life. Thank you for all the smiles, laughs, cute moments, random conversations and all those little things that might seem ordinary but mean so much to me.',
      'I genuinely hope ki ye naya saal tumhare liye bohot saari happiness lekar aaye. Tumhare saare dreams poore ho, tum jo bhi achieve karna chahti ho woh sab achieve karo, aur tumhe life mein har woh cheez mile jo tum deserve karti ho.',
      'I want to see you growing, succeeding, smiling and becoming the best version of yourself. And I hope I get to cheer for you at every little and big achievement.',
      "I don't want this year to be just about dates changing on a calendar. I want it to be about new experiences, silly adventures, endless laughter, beautiful memories and countless reasons to smile together.",
      "I know life won't always be perfect, but I hope we always find reasons to stay happy, keep understanding each other and make our bond even stronger.",
      "And one thing I want you to remember: You are special. Not just today, not just because it's New Year, but every single day.",
      'If I could make one wish for this year, it would be to see you happy and to have you beside me while we make another beautiful chapter of our story.',
      "Here's to more smiles, more love, more memories and more years of US. ❤️",
      'I hope this little website made you smile, because that\'s exactly what I wanted.',
      'Happy New Year, My Pretty Girl! 💗',
    ],
    closing: 'With lots and lots of love,',
    signature: 'Forever your favourite person ❤️',
    signatureName: '— Jal (Your Solace✨)',
    ps: "P.S. You're still my favourite notification, my favourite distraction and my favourite human. Hehehe! 😘",
  },

  reasons: [
    { icon: 'smile', text: 'Your beautiful smile.' },
    { icon: 'sparkles', text: 'The way you make ordinary moments special.' },
    { icon: 'message', text: 'Your cute little talks.' },
    { icon: 'heart', text: 'Your beautiful heart.' },
    { icon: 'sun', text: 'Your ability to make me smile.' },
    { icon: 'star', text: 'Your uniqueness.' },
    { icon: 'flower', text: 'The happiness you bring into my life.' },
    { icon: 'gift', text: 'The little things you do.' },
    { icon: 'feather', text: 'The person you are becoming.' },
    { icon: 'crown', text: "Simply because you're YOU." },
  ],

  // 6 real photos from your folder (all captions editable right here!)
  memories: [
    {
      src: 'assets/photos/photo_1.jpg',
      caption: 'Our favourite moment',
      date: '18 Oct 2026',
      pos: 'center 72%',
    },
    {
      src: 'assets/photos/photo_2.jpg',
      caption: 'Us being us',
      date: '18 Oct 2026',
      pos: 'center 68%',
    },
    {
      src: 'assets/photos/photo_3.jpg',
      caption: 'That beautiful smile',
      date: '18 Oct 2026',
      pos: 'center 58%',
    },
    {
      src: 'assets/photos/photo_4.jpg',
      caption: 'One of my happiest days',
      date: '18 Oct 2026',
      pos: 'center 68%',
    },
    {
      src: 'assets/photos/photo_5.jpg',
      caption: "A memory I'll always keep",
      date: '19 Oct 2026*',
      pos: 'center 58%',
    },
    {
      src: 'assets/photos/photo_6.jpg',
      caption: 'More memories to come',
      date: 'Umiya Mataji Temple, Unjha',
      contain: true,
    },
  ],

  promises: [
    'I promise to support your dreams.',
    'I promise to celebrate your achievements.',
    'I promise to keep making you smile.',
    'I promise to listen and understand you.',
    'I promise to create beautiful memories with you.',
    'I promise to keep choosing us.',
  ],
};
