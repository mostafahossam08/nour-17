/**
 * ============================================================
 *   NOUR'S 17TH BIRTHDAY — CONFIGURATION
 *   English-dominant romantic layout + soft Arabic subtitles
 * ============================================================
 */
const SITE_CONFIG = {
  herNameEn: "Nour",
  herNameAr: "نور",
  herNickname: "My Angel 🎀",
  hisNameEn: "Mostafa",
  hisNameAr: "مصطفى",
  age: 17,

  // Exact start date of your story (YYYY-MM-DD) — edit anytime
  relationshipStartDate: "2023-04-25",

  // Optional 4-digit passcode lock (set to "" to disable, or e.g. "1412")
  passcode: "",
  passcodeHint: "Your Birthday (DDMM)",

  // Featured dual Polaroids in the Hero Envelope
  heroPolaroids: [
    { src: "media/photo-1.jpg", caption: "My favorite smile" },
    { src: "media/photo-7.jpg", caption: "Always us ♥" }
  ],

  // Per-section soundtrack:
  // Plays local file in music/ if present, otherwise plays the full official YouTube track automatically!
  playlist: [
    {
      sectionId: "hero",
      title: "Birds of a Feather",
      artist: "Billie Eilish",
      src: "music/birds-of-a-feather.mp3",
      youtubeId: "V9PVRfjEBTI",
      startSeconds: 5
    },
    {
      sectionId: "tree-section",
      title: "Die With A Smile",
      artist: "Lady Gaga & Bruno Mars",
      src: "music/die-with-a-smile.mp3",
      youtubeId: "kPa7bsKwL-c",
      startSeconds: 12
    },
    {
      sectionId: "reasons-section",
      title: "Lovesong",
      artist: "Adele",
      src: "music/lovesong.mp3",
      youtubeId: "4m6Yc0XoQjI",
      startSeconds: 8
    },
    {
      sectionId: "letter-section",
      title: "Sailor Song",
      artist: "Gigi Perez",
      src: "music/sailor-song.mp3",
      youtubeId: "KZGWfHdfWQs",
      startSeconds: 10
    },
    {
      sectionId: "wish-section",
      title: "Beanie",
      artist: "Chezile",
      src: "music/beanie.mp3",
      youtubeId: "tERTBPdVivc",
      startSeconds: 4
    }
  ],

  // Blooming Heart Tree Typewriter Note
  treeNoteLines: [
    "To the love of my life, Nour…",
    "If I could choose a place to stay forever,",
    "it would always be right next to you.",
    "The longer I'm with you, the more I fall in love with you."
  ],
  treeNoteAr: "كل يوم بيعدي وإحنا سوا بحبك أكتر من اليوم اللي قبله 💗",

  // Real Photos & Videos Gallery (scratch: true adds interactive Scratch-to-Reveal foil!)
  memories: [
    {
      type: "image",
      src: "media/photo-6.jpg",
      scratch: true,
      scratchLabel: "Scratch for a secret ✨",
      captionEn: "In my wallet since 2023",
      captionAr: "دايماً في محفظتي من ٢٠٢٣",
      date: "Since 2023"
    },
    {
      type: "image",
      src: "media/photo-5.jpg",
      scratch: true,
      scratchLabel: "Scratch to reveal 💗",
      captionEn: "My favorite hand to hold",
      captionAr: "أحلى إيد في الدنيا",
      date: "Always"
    },
    {
      type: "image",
      src: "media/photo-1.jpg",
      captionEn: "Walks that feel like home",
      captionAr: "مشوارنا وضحكتنا سوا",
      date: "Memory 03"
    },
    {
      type: "image",
      src: "media/photo-7.jpg",
      captionEn: "That shy little smile",
      captionAr: "الضحكة الحلوة دي",
      date: "Memory 04"
    },
    {
      type: "image",
      src: "media/photo-4.jpg",
      captionEn: "Even the night lights draw a heart around us",
      captionAr: "حتى نور الليل رسم قلب حوالينا",
      date: "Starry Night"
    },
    {
      type: "image",
      src: "media/photo-2.jpg",
      captionEn: "Late-night smiles",
      captionAr: "سهرنا وضحكتنا بالليل",
      date: "Midnight"
    },
    {
      type: "image",
      src: "media/photo-3.jpg",
      captionEn: "Always right behind me, cheering me on",
      captionAr: "دايماً في ضهري ومعايا",
      date: "Forever"
    }
  ],

  // Reasons I Love You (3D Flip Cards — English dominant, soft Arabic below)
  reasons: [
    {
      frontEn: "My Angel 🎀",
      frontAr: "ملاكي",
      backEn: "Three years and counting, and you still make my heart skip a beat every single day.",
      backAr: "أكتر من ٣ سنين سوا ولسه قلبي بيفرح بيكي كل يوم زي أول مرة."
    },
    {
      frontEn: "Your Gentle Heart",
      frontAr: "قلبك الطيب",
      backEn: "From loving Bella to feeding street cats and dogs — I've never seen a soul as soft as yours.",
      backAr: "حنيتك على بيلا وقطط وكلاب الشارع بتفكرني دايماً إن قلبك مفيش زيه."
    },
    {
      frontEn: "Our Little Words",
      frontAr: "تفاصيلنا وكلامنا",
      backEn: "Every \"طويب\", every \"بحبك عامةً\", every \"يكوتي\" — you turned ordinary words into my favorite language.",
      backAr: "كل \"طويب\" و\"بحبك عامةً\" و\"يكوتي\" بتخليني أبتسم من غير ما أحس."
    },
    {
      frontEn: "Always Pushing Me",
      frontAr: "سندي وتشجيعك",
      backEn: "Reminding me to study, helping me late at night, believing in me even when I'm tired.",
      backAr: "دايماً جنبي وبتشجعيني أذاكر وأنجح وبتخليني عايز أكون أحسن عشانك."
    },
    {
      frontEn: "Through Everything",
      frontAr: "رغم كل حاجة",
      backEn: "Even on hard days, choosing each other over and over is my favorite part of our story.",
      backAr: "مهما عدينا بصعوبات، إني بختارك كل يوم تاني هو أجمل قرار في حياتي."
    },
    {
      frontEn: "My Future Wife",
      frontAr: "مراتي بإذن الله",
      backEn: "Every goal I'm working toward leads to one promise: coming to your door the right way.",
      backAr: "يارب نتخطب ونتجوز.. كل تعبي عشان اليوم اللي تبقى فيه مراتي."
    }
  ],

  // Heartfelt Birthday Letter
  letter: {
    greetingEn: "To My Angel, Nour,",
    greetingAr: "إلى ملاكي ونور حياتي،",
    paragraphsEn: [
      "Happy 17th Birthday, my love. Over three years with you, and I still keep your photo right inside my wallet just like day one — and I still catch myself smiling at how lucky I am to have you.",
      "I know we've been through ups and downs, and I know sometimes my worry or jealousy gets a little loud — only because you mean everything to me, and I promise to keep learning how to love you softer and better every single day.",
      "Thank you for your kind heart, for pushing me to be my best, for all our late nights, and for never letting go. I'm working hard for our dream — so one day, all our \"يارب نتجوز\" jokes turn into our real life together."
    ],
    paragraphsAr: [
      "كل سنة وإنتي طيبة يا نور عيني، وعقبال مليون سنة وإحنا سوا. أكتر من ٣ سنين وإنتي أجمل حاجة في حياتي، وبوعدك أفضل دايماً أحاول أكون أحسن عشانك، ولحد ما ييجي اليوم اللي أجيلك فيه رسمي وتبقي مراتي.. بحبك عامةً وأكتر من أي كلام."
    ],
    signatureEn: "Forever yours, Mostafa ♥",
    signatureAr: "بكل حب، مصطفى"
  },

  // Sends Nour's wishes & replies directly to Mostafa's email!
  replyEndpoint: "https://formsubmit.co/ajax/mostafahossamawd27@gmail.com"
};
