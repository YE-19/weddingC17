/**
 * =========================================================================
 * ملف بيانات وتفاصيل دعوة الزفاف (بيانات العروسين فريدة ومازن)
 * INVITATION CONFIGURATION FILE
 * =========================================================================
 */

export const INVITATION_DATA = {
  // =========================================================================
  // 📸 قسم الصور
  // =========================================================================
  images: {
    // صورة العروسين
    couple: "/pic1.jpg",

    // صور معرض الصور (3 صور معروضة)
    gallery1: "/pic1.jpg",
    gallery2: "/pic2.jpg",
    gallery3: "/pic3.jpg",

    // صورة الأطفال في أسفل الدعوة
    children: "/children.png",

    // صورة الظرف الملكي (شاشة البداية)
    envelope: "/envelope.png",

    // صورة الستارة المخملية (أعلى البطاقة)
    curtain: "/curtain.png",

    // صورة باقة الورد (أعلى اليمين)
    bouquet: "/bouquet.png",

    // صورة الحمامة الطائرة
    dove: "/dove.png",
  },

  // ترويسة الغلاف والظرف
  envelopeHeader: "WE ARE GETTING ENGAGED",

  // الاسمان بالخط الإنجليزي المائل
  scriptNames: "Farida & Mazen",

  // ترويسة الدعوة
  headerTitleEn: "THE ENGAGEMENT OF OUR CHILDREN",
  headerTitleAr: "حفل زفاف مبارك",

  // بيانات العريس
  groom: {
    name: "Mazen",
    nameAr: "مازن",
    subtitle: "GROOM"
  },

  // بيانات العروس
  bride: {
    name: "Farida",
    nameAr: "فريدة",
    subtitle: "BRIDE"
  },

  // عبارة الدعوة الترحيبية بالإنجليزية
  welcomeMessage: "We would love to have you with us as we celebrate the beginning of our forever.",

  // معرض الصور (3 صور: pic1, pic2, pic3)
  gallery: {
    title: "PHOTO GALLERY",
    photos: [
      { id: 1, src: "/pic1.jpg", fallback: "/images/pic1.jpg", alt: "Farida & Mazen" },
      { id: 2, src: "/pic2.jpg", fallback: "/images/pic2.jpg", alt: "Farida & Mazen" },
      { id: 3, src: "/pic3.jpg", fallback: "/images/pic3.jpg", alt: "Farida & Mazen" },
    ],
    photoMainPortrait: "/pic1.jpg",
  },

  // تفاصيل الموعد والوقت (العد التنازلي)
  schedule: {
    headingEn: "THE ENGAGEMENT PARTY WILL TAKE PLACE AT:",
    timeDisplay: "08:00 PM",
    dateDayName: "FRIDAY",
    dateDayNameAr: "الجمعة",
    dateDayNumber: "08",
    dateMonthYear: "JANUARY 2027",
    dateMonthYearAr: "يناير ٢٠٢٧",
    // تاريخ ووقت الحفل: 8 يناير الساعة 08:00 مساءً
    targetDateTime: "2027-01-08T20:00:00"
  },

  // تفاصيل المكان وخريطة الموقع (قاعة نيو روندين - ميامي الجديدة)
  location: {
    title: "LOCATION",
    venueName: "New Rondine",
    venueNameAr: "قاعة نيو روندين",
    address: "Miami El Gedida, Alexandria, Egypt",
    addressAr: "ميامي الجديدة، الإسكندرية",
    // رابط الخريطة المرسل من المستخدم
    mapUrl: "https://maps.google.com/maps/place//data=!4m2!3m1!1s0x14f5dbbcfeba7119:0x249842ad4d7ac94a?entry=s&sa=X&ved=2ahUKEwir94-Z1K6YAxWF1AIHHV5dASkQ4kB6BAghEAA&hl=en",
    googleMapsUrl: "https://maps.google.com/maps/place//data=!4m2!3m1!1s0x14f5dbbcfeba7119:0x249842ad4d7ac94a?entry=s&sa=X&ved=2ahUKEwir94-Z1K6YAxWF1AIHHV5dASkQ4kB6BAghEAA&hl=en",
    // تضمين الخريطة
    mapEmbedIframe: "https://maps.google.com/maps?q=New+Rondine+Miami+Alexandria&hl=ar&z=15&output=embed"
  },

  // تأكيد الحضور ورسائل التهنئة للعروسين (RSVP)
  rsvp: {
    title: "RSVP",
    subtitle: "PLEASE CONFIRM YOUR ATTENDANCE",
    namePlaceholder: "Your Full Name",
    messagePlaceholder: "Leave a warm message for Farida & Mazen...",
    submitText: "CONFIRM RSVP",
    successHeading: "THANK YOU!",
    successMessage: "Your attendance response has been received with love for Farida & Mazen ❤️"
  },

  // مسار ملف الموسيقى الرومانسية
  audioTrack: "/song.mp3"
};
