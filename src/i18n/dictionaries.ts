export type Locale = 'en' | 'sq';

const en = {
  editorial: {
    home: 'Home',
    experience: 'The experience',
    film: 'A glimpse of Villa Ada',
    pause: 'Pause film',
    play: 'Play film',
    details: 'All amenities',
    experienceLead: 'Days outside.',
    experienceEmphasis: 'Time together.',
    experienceIntro:
      'A swim. A slow afternoon. One more evening under the trees.',
    journey: 'Approx. 25 minutes by car',
    directions: 'Get directions',
  },
  metadata: {
    title: 'Villa Ada | Private Villa 25 Minutes from Prishtina',
    description:
      'Villa Ada is a private retreat 25 minutes from Prishtina for up to 10 guests, with a private swimming pool, hot tub, sauna and generous outdoor spaces.',
    openGraphLocale: 'en_US',
  },
  brand: {
    tagline: 'A PRIVATE RETREAT',
  },
  navigation: {
    links: ['The villa', 'Wellness', 'Gallery', 'The details', 'Location'],
    book: 'Book your stay',
    stay: 'Your stay',
    menu: 'Menu',
    mobileEyebrow: 'A little look around',
  },
  accessibility: {
    skipToContent: 'Skip to content',
    brandHome: 'Villa Ada home',
    mainNavigation: 'Main navigation',
    openMenu: 'Open navigation menu',
    navigationMenu: 'Navigation menu',
    closeMenu: 'Close navigation menu',
    mobileNavigation: 'Mobile navigation',
    languageSwitcher: 'Choose language',
  },
  booking: {
    comingSoon: 'Our Airbnb listing is coming soon.',
    comingSoonCompact: 'Coming soon on Airbnb',
    viewOnAirbnb: 'View on Airbnb',
    opensNewTab: ' (opens in a new tab)',
  },
  contact: {
    phone: 'Phone',
    whatsapp: 'WhatsApp',
    social: 'Social media',
  },
  hero: {
    line: 'Pool, hot tub and sauna for up to 10 people, about 25 minutes from Prishtina.',
    kicker: 'A private retreat · 25 minutes from Prishtina',
    heading: { lead: 'A slower', emphasis: 'kind of stay.' },
    intro: ['Pool days. Unhurried evenings.', 'A little world of your own.'],
    discover: 'Discover Villa Ada',
    galleryLink: 'Take a look around',
  },
  introduction: {
    label: 'The escape',
    heading: {
      lead: 'A place to pause.',
      emphasis: 'Room to be together.',
    },
    paragraphs: [
      'Close to Prishtina, a little further from the everyday. Villa Ada is a private retreat for pool days, long evenings outdoors and time with your favourite people.',
      'With space for ten, a generous garden and your own pool, hot tub and sauna, there’s room to settle in. And very little reason to hurry.',
    ],
    link: 'Make yourself at home',
    stats: [
      {
        value: '10',
        label: 'Guests',
        note: 'Bring your favourite people',
      },
      {
        value: '2',
        label: 'Bedrooms',
        note: 'Plus sleeping space in the living area',
      },
      {
        value: '1 + WC',
        label: 'Bathrooms',
        note: 'A full bathroom & an extra WC',
      },
      {
        value: 'All yours',
        label: 'The whole villa',
        note: 'Pool, garden, hot tub & sauna',
      },
    ],
  },
  wellness: {
    link: 'Explore the spaces',
  },
  outdoors: {
    paragraphs: [
      'Long afternoons become BBQ evenings. Settle into the covered lounge, gather around the table or find a quiet moment in the hammock.',
      'From the first dip to the last conversation, the garden brings everyone together.',
    ],
  },
  villa: {
    description:
      'A fireplace, exposed brick and timber beams give the living room its warm, easy character. The fully equipped kitchen and dining area keep everyone connected between days outside.',
    sleepingTitle: 'Space for up to 10',
    sleeping: [
      { space: 'Bedroom one', guests: '4 guests' },
      { space: 'Bedroom two', guests: '2 guests' },
      { space: 'Living area', guests: '4 guests' },
    ],
    interiorCaptions: [
      'Room to rest',
      'Gather around the table',
      'The everyday comforts',
    ],
  },
  gallery: {
    label: 'The photographs',
    seeAll: 'See all {count} photographs',
    winterTaken: 'December',
    groups: {
      wellness: 'Pool and wellness',
      outdoors: 'Outside',
      interiors: 'Inside',
      winter: 'In winter',
    },
    openPhotograph: 'Open photograph',
    of: 'of',
    lightboxAria: 'Villa Ada photo gallery',
    close: 'Close gallery',
    previous: 'Previous photograph',
    next: 'Next photograph',
  },
  amenities: {
    label: 'The details',
    heading: { lead: 'Settle in.', emphasis: 'It’s all here.' },
    intro: 'The little things that make a stay feel easy, inside and out.',
    groups: [
      {
        title: 'Wellness & outdoors',
        items: [
          'Private outdoor swimming pool',
          'Private hot tub',
          'Private sauna',
          'Private garden',
          'BBQ / grill',
          'Covered outdoor lounge',
          'Outdoor seating and dining',
          'Sun loungers',
          'Hammock',
        ],
      },
      {
        title: 'Indoors',
        items: [
          'Indoor fireplace',
          'Air conditioning',
          'Wi-Fi',
          'Large living room',
          'Indoor dining area',
        ],
      },
      {
        title: 'Kitchen',
        items: [
          'Fully equipped kitchen',
          'Oven',
          'Stovetop',
          'Refrigerator / freezer',
        ],
      },
      {
        title: 'Bathroom',
        items: ['Walk-in shower', 'Hair dryer', 'Additional WC'],
      },
      { title: 'Practical', items: ['Private on-site parking'] },
    ],
  },
  location: {
    mapLabel: 'Location',
    showMap: 'Show the map',
    openInMaps: 'Open in Google Maps',
    mapTitle: 'Interactive map showing the Villa Ada location',
    byline: 'An easy drive. A different pace.',
    label: 'Near, yet away',
    heading: { lead: 'Less travelling.', emphasis: 'More being here.' },
    description:
      'Close enough for an easy escape from Prishtina, with the privacy and open air of a stay outside the city.',
    origin: 'Prishtina',
    destination: 'Villa Ada',
    routeAria: '25 minutes by car from Prishtina to Villa Ada',
  },
  practical: {
    title: 'Before you come',
    askTitle: 'Ask us about',
    topics: {
      arrival: {
        name: 'Check in and out',
        asked: 'check in and check out times',
      },
      minimumStay: { name: 'Minimum stay', asked: 'the minimum stay' },
      parking: { name: 'Parking', asked: 'parking' },
      included: { name: 'Included', asked: 'what is included' },
      pets: { name: 'Pets', asked: 'pets' },
      events: { name: 'Celebrations', asked: 'celebrations and music' },
      poolSeason: { name: 'Pool season', asked: 'the pool season' },
    },
  },
  reviews: {
    label: 'Guest book',
    heading: 'Words from our guests.',
  },
  finalCta: {
    label: 'Your stay at Villa Ada',
    heading: { lead: 'A little less rush.', emphasis: 'A little more you.' },
    intro: [
      'Bring your favourite people.',
      'We’ve made room for the slow days.',
    ],
    galleryLink: 'One more look around',
    location: 'Private villa · 25 minutes from Prishtina',
  },
  request: {
    open: 'Choose your dates',
    title: 'When are you coming?',
    close: 'Close',
    arrival: 'Arrival',
    departure: 'Departure',
    guests: 'Guests',
    guestsUnset: 'Not sure yet',
    send: 'Send on WhatsApp',
    terms:
      'This is a request, not a booking. Your dates are held only once we confirm them.',
    problems: {
      arrival: 'Choose your arrival date.',
      departure: 'Choose your departure date.',
      past: 'The arrival date has passed. Choose a later one.',
      order: 'Departure must be after arrival.',
    },
    message: {
      dates:
        'Hello Villa Ada! We would like to stay from {arrival} to {departure} ({nights}).',
      guests: 'We are {guests}.',
      close: 'Is the villa free on these dates?',
      night: 'night',
      nights: 'nights',
    },
  },
  day: {
    rail: 'A day at Villa Ada',
    current: 'Now showing',
    chapters: [
      {
        time: '08:00',
        name: 'Morning',
        topic: 'Sleeping',
        title: 'Wake up under the beams.',
      },
      {
        time: '11:00',
        name: 'Midday',
        topic: 'The pool',
        title: 'The pool is yours alone.',
      },
      {
        time: '15:00',
        name: 'Afternoon',
        topic: 'Outdoor living',
        title: 'Shade, a grill and a hammock.',
      },
      {
        time: '19:30',
        name: 'Golden hour',
        topic: 'From above',
        title: 'The villa from above.',
      },
      {
        time: '21:00',
        name: 'Evening',
        topic: 'Inside',
        title: 'Light the fire.',
      },
      {
        time: '23:00',
        name: 'Night',
        topic: 'Dates and location',
        title: 'When are you coming?',
      },
    ],
    filmCaption: 'Villa Ada from above, at sunset.',
    sleepsTitle: 'Who sleeps where',
    rooms: 'Two bedrooms, one full bathroom and an extra WC.',
    morningAlt:
      'Bedroom under dark timber beams, morning light through a lace curtain',
    poolAlt:
      'The pool at midday with the garden steps, the hammock and the house behind the spruces',
    loungeAlt: 'Covered lounge in the shade, the living room behind the glass',
    fireAlt:
      'Fire burning in the stone fireplace, with split logs stacked beneath',
    livingAlt:
      'The living room after dark, with the lights on and snow outside the windows',
    livingCaption: 'December, with the holiday decorations up.',
    grillAlt: 'Brick grill with a worktop and sink under a timber roof',
    nightAlt:
      'The hot tub steaming under string lights, the sauna glowing beside it',
    nightCaption: 'The hot tub and the sauna on a December night.',
    whatsappCta: 'Message us on WhatsApp',
    whatsappText: 'Hello Villa Ada, I have a question about the villa.',
    call: 'Call',
  },
  aerial: {
    choose: 'Tap a place to see it.',
    planAlt:
      'Villa Ada from the air at sunset: the house above, the pool below, the sauna and hot tub on the left',
    places: {
      pool: {
        pin: 'Pool',
        name: 'The pool',
        text: 'Private, with sun loungers along one side.',
        alt: 'The pool at sunset, with the hammock and the hot tub behind it',
      },
      hotTub: {
        pin: 'Hot tub',
        name: 'The hot tub',
        text: 'Beside the sauna, looking out over the hammock and the garden.',
        alt: 'View from the bubbling hot tub toward the hammock and the lounge',
      },
      sauna: {
        pin: 'Sauna',
        name: 'The sauna',
        text: 'Lined with timber, with a window onto the garden.',
        alt: 'Inside the sauna: timber benches, hot stones and a window',
      },
      lounge: {
        pin: 'Lounge',
        name: 'The poolside lounge',
        text: 'Covered seating, a few steps from the water.',
        alt: 'Covered seating with the pool and the sun loungers in front',
      },
      grill: {
        pin: 'Grill',
        name: 'The grill',
        text: 'Brick built, with a worktop, a sink and a table under the roof.',
        alt: 'The brick grill beneath the spruces',
      },
      house: {
        pin: 'House',
        name: 'The house',
        text: 'A living room with a fireplace, a full kitchen and two bedrooms.',
        alt: 'Living room with the fireplace, the kitchen behind it',
      },
    },
  },
  footer: {
    intro: ['Your own little escape.', 'Just outside Prishtina.'],
    backToTop: 'Back to the top',
    copyright: 'Villa Ada',
    closing: 'Private pool. Warm welcome. Slow days.',
  },
  images: {
    hero: 'Villa Ada private swimming pool surrounded by greenery and outdoor spaces',
    exterior:
      'Villa Ada pool, hot tub and private sauna set beneath mature trees',
    bedroomFour: 'Bedroom one with sleeping space for four guests',
    kitchen: 'Fully equipped kitchen and indoor dining table',
    bathroom: 'Full bathroom with a glass walk-in shower',
    gallery: [
      'Private pool and garden at Villa Ada',
      'Private hot tub beside the pool',
      'Private timber sauna interior',
      'Covered poolside seating area',
      'Pool, sauna and hot tub in the garden',
      'Covered outdoor lounge',
      'Outdoor brick BBQ area',
      'Living room with indoor fireplace',
      'Living room opening toward the pool',
      'Villa Ada bedroom sleeping four guests',
      'Villa Ada double bedroom',
      'Fully equipped kitchen and indoor dining area',
      'Full bathroom with walk-in shower',
      'Villa Ada entrance with exposed brick wall',
      'Open-plan living room with the fireplace and kitchen beyond',
      'Kitchen with an exposed brick wall and a wooden serving cart',
      'Fairy lights at the window, the valley under snow at dusk',
      'The hot tub steaming on a winter night, beneath the Villa Ada sign',
      'The sauna glowing warm on a winter night',
      'The lit pool at night, the garden under snow',
      'Snow-covered spruces and the garden steps at night',
      'The covered lounge after fresh snow',
    ],
  },
  notFound: {
    title: 'This page is not here.',
    body: 'The address may have changed. The villa is still where it was.',
    home: 'Back to Villa Ada',
  },
} as const;

type DeepWiden<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly DeepWiden<U>[]
    : T extends object
      ? { readonly [K in keyof T]: DeepWiden<T[K]> }
      : T;

export type Dictionary = DeepWiden<typeof en>;

const sq: Dictionary = {
  editorial: {
    home: 'Ballina',
    experience: 'Përjetimi',
    film: 'Një vështrim në Villa Ada',
    pause: 'Ndaloni videon',
    play: 'Luani videon',
    details: 'Të gjitha komoditetet',
    experienceLead: 'Ditë jashtë.',
    experienceEmphasis: 'Kohë së bashku.',
    experienceIntro: 'Një not. Një pasdite e qetë. Edhe një mbrëmje nën pemë.',
    journey: 'Rreth 25 minuta me makinë',
    directions: 'Shikoni udhëzimet',
  },
  metadata: {
    title: 'Villa Ada | Vilë private 25 minuta nga Prishtina',
    description:
      'Villa Ada është një strehë private 25 minuta nga Prishtina për deri në 10 mysafirë, me pishinë private, xhakuzi, sauna dhe ambiente të bollshme të jashtme.',
    openGraphLocale: 'sq_AL',
  },
  brand: {
    tagline: 'NJË STREHË PRIVATE',
  },
  navigation: {
    links: ['Vila', 'Relaksi', 'Galeria', 'Detajet', 'Vendndodhja'],
    book: 'Rezervoni qëndrimin',
    stay: 'Qëndrimi juaj',
    menu: 'Menyja',
    mobileEyebrow: 'Një shëtitje e vogël',
  },
  accessibility: {
    skipToContent: 'Kalo te përmbajtja',
    brandHome: 'Ballina e Villa Ada',
    mainNavigation: 'Navigimi kryesor',
    openMenu: 'Hap menynë e navigimit',
    navigationMenu: 'Menyja e navigimit',
    closeMenu: 'Mbyll menynë e navigimit',
    mobileNavigation: 'Navigimi në celular',
    languageSwitcher: 'Zgjidhni gjuhën',
  },
  booking: {
    comingSoon: 'Profili ynë në Airbnb do të jetë së shpejti aktiv.',
    comingSoonCompact: 'Së shpejti në Airbnb',
    viewOnAirbnb: 'Shikoni në Airbnb',
    opensNewTab: ' (hapet në një skedë të re)',
  },
  contact: {
    phone: 'Telefoni',
    whatsapp: 'WhatsApp',
    social: 'Rrjetet sociale',
  },
  hero: {
    line: 'Pishinë, xhakuzi dhe saunë për deri në 10 veta, rreth 25 minuta nga Prishtina.',
    kicker: 'Një strehë private · 25 minuta nga Prishtina',
    heading: { lead: 'Një ritëm', emphasis: 'më i qetë.' },
    intro: [
      'Ditë pranë pishinës. Mbrëmje pa ngut.',
      'Një botë e vogël vetëm për ju.',
    ],
    discover: 'Zbuloni Villa Ada',
    galleryLink: 'Shikoni përreth',
  },
  introduction: {
    label: 'Shkëputja',
    heading: {
      lead: 'Një vend për të ndalur.',
      emphasis: 'Hapësirë për të qenë bashkë.',
    },
    paragraphs: [
      'Pranë Prishtinës, por larg ritmit të përditshëm. Villa Ada është një strehë private për ditë pranë pishinës, mbrëmje të gjata jashtë dhe kohë me njerëzit tuaj të dashur.',
      'Me hapësirë për dhjetë veta, një kopsht të bollshëm, pishinë, xhakuzi dhe sauna private, këtu mund të rehatoheni pa pasur asnjë arsye për t’u ngutur.',
    ],
    link: 'Ndihuni si në shtëpi',
    stats: [
      {
        value: '10',
        label: 'Mysafirë',
        note: 'Ejani me njerëzit tuaj të dashur',
      },
      {
        value: '2',
        label: 'Dhoma gjumi',
        note: 'Plus hapësirë fjetjeje në sallon',
      },
      {
        value: '1 + WC',
        label: 'Banjo',
        note: 'Një banjo e plotë dhe një tualet shtesë',
      },
      {
        value: 'Vetëm për ju',
        label: 'E gjithë vila',
        note: 'Pishina, kopshti, xhakuzi dhe sauna',
      },
    ],
  },
  wellness: {
    link: 'Eksploroni hapësirat',
  },
  outdoors: {
    paragraphs: [
      'Pasditet e gjata kthehen në mbrëmje pranë skarës. Rehatohuni në sallonin e mbuluar, mblidhuni rreth tryezës ose gjeni një çast qetësie në hamak.',
      'Nga zhytja e parë deri te biseda e fundit, kopshti i bashkon të gjithë.',
    ],
  },
  villa: {
    description:
      'Oxhaku, tullat e ekspozuara dhe trarët prej druri i japin sallonit një atmosferë të ngrohtë e të çlirët. Kuzhina e pajisur plotësisht dhe hapësira e ushqimit i mbajnë të gjithë pranë mes ditëve të kaluara jashtë.',
    sleepingTitle: 'Hapësirë për deri në 10 persona',
    sleeping: [
      { space: 'Dhoma e parë', guests: '4 mysafirë' },
      { space: 'Dhoma e dytë', guests: '2 mysafirë' },
      { space: 'Salloni', guests: '4 mysafirë' },
    ],
    interiorCaptions: [
      'Hapësirë për pushim',
      'Mblidhuni rreth tryezës',
      'Komoditeti i përditshëm',
    ],
  },
  gallery: {
    label: 'Fotografitë',
    seeAll: 'Shikoni të gjitha {count} fotografitë',
    winterTaken: 'Dhjetor',
    groups: {
      wellness: 'Pishina dhe relaksi',
      outdoors: 'Jashtë',
      interiors: 'Brenda',
      winter: 'Në dimër',
    },
    openPhotograph: 'Hap fotografinë',
    of: 'nga',
    lightboxAria: 'Galeria e fotografive të Villa Ada',
    close: 'Mbyll galerinë',
    previous: 'Fotografia e mëparshme',
    next: 'Fotografia tjetër',
  },
  amenities: {
    label: 'Detajet',
    heading: { lead: 'Rehatohuni.', emphasis: 'Gjithçka është këtu.' },
    intro:
      'Të gjitha gjërat e vogla që e bëjnë qëndrimin të lehtë, brenda dhe jashtë.',
    groups: [
      {
        title: 'Relaksi dhe ambientet e jashtme',
        items: [
          'Pishinë private e jashtme',
          'Xhakuzi privat',
          'Sauna private',
          'Kopsht privat',
          'Skarë',
          'Sallon i jashtëm i mbuluar',
          'Ulëse dhe hapësirë ushqimi jashtë',
          'Shezllonë',
          'Shtrat i varur',
        ],
      },
      {
        title: 'Ambientet e brendshme',
        items: [
          'Oxhak i brendshëm',
          'Klimatizim',
          'Wi-Fi',
          'Sallon i madh',
          'Hapësirë ushqimi brenda',
        ],
      },
      {
        title: 'Kuzhina',
        items: [
          'Kuzhinë e pajisur plotësisht',
          'Furrë',
          'Pllakë gatimi',
          'Frigorifer me ngrirës',
        ],
      },
      {
        title: 'Tualeti',
        items: ['Dush', 'Tharëse flokësh', 'Tualet shtesë'],
      },
      { title: 'Praktike', items: ['Parkim privat në pronë'] },
    ],
  },
  location: {
    mapLabel: 'Lokacioni',
    showMap: 'Shfaqni hartën',
    openInMaps: 'Hape në Google Maps',
    mapTitle: 'Hartë interaktive që tregon lokacionin e Villa Ada',
    byline: 'Një udhëtim i lehtë. Një ritëm tjetër.',
    label: 'Afër, por larg',
    heading: { lead: 'Më pak rrugë.', emphasis: 'Më shumë kohë këtu.' },
    description:
      'Mjaft afër Prishtinës për një shkëputje të lehtë, me privatësinë dhe ajrin e pastër të një qëndrimi jashtë qytetit.',
    origin: 'Prishtina',
    destination: 'Villa Ada',
    routeAria: '25 minuta me makinë nga Prishtina në Villa Ada',
  },
  practical: {
    title: 'Para se të vini',
    askTitle: 'Na pyesni për',
    topics: {
      arrival: {
        name: 'Ardhja dhe largimi',
        asked: 'orarin e ardhjes dhe të largimit',
      },
      minimumStay: { name: 'Qëndrimi minimal', asked: 'qëndrimin minimal' },
      parking: { name: 'Parkimi', asked: 'parkimin' },
      included: { name: 'Të përfshira', asked: 'çfarë përfshihet' },
      pets: { name: 'Kafshët shtëpiake', asked: 'kafshët shtëpiake' },
      events: { name: 'Festat', asked: 'festat dhe muzikën' },
      poolSeason: { name: 'Sezoni i pishinës', asked: 'sezonin e pishinës' },
    },
  },
  reviews: {
    label: 'Libri i mysafirëve',
    heading: 'Fjalë nga mysafirët tanë.',
  },
  finalCta: {
    label: 'Qëndrimi juaj në Villa Ada',
    heading: { lead: 'Pak më pak ngut.', emphasis: 'Pak më shumë për ju.' },
    intro: [
      'Ejani me njerëzit tuaj të dashur.',
      'Kemi krijuar hapësirë për ditët e qeta.',
    ],
    galleryLink: 'Edhe një shikim përreth',
    location: 'Vilë private · 25 minuta nga Prishtina',
  },
  request: {
    open: 'Zgjidhni datat',
    title: 'Kur vini?',
    close: 'Mbyll',
    arrival: 'Ardhja',
    departure: 'Largimi',
    guests: 'Mysafirë',
    guestsUnset: 'Nuk e dimë ende',
    send: 'Dërgoni në WhatsApp',
    terms:
      'Kjo është kërkesë, jo rezervim. Datat janë tuajat vetëm pasi t’i konfirmojmë ne.',
    problems: {
      arrival: 'Zgjidhni datën e ardhjes.',
      departure: 'Zgjidhni datën e largimit.',
      past: 'Data e ardhjes ka kaluar. Zgjidhni një datë tjetër.',
      order: 'Largimi duhet të jetë pas ardhjes.',
    },
    message: {
      dates:
        'Përshëndetje Villa Ada! Dëshirojmë të qëndrojmë nga {arrival} deri më {departure} ({nights}).',
      guests: 'Jemi {guests} veta.',
      close: 'A është vila e lirë në këto data?',
      night: 'natë',
      nights: 'netë',
    },
  },
  day: {
    rail: 'Një ditë në Villa Ada',
    current: 'Tani',
    chapters: [
      {
        time: '08:00',
        name: 'Mëngjesi',
        topic: 'Fjetja',
        title: 'Zgjohuni nën trarë druri.',
      },
      {
        time: '11:00',
        name: 'Mesdita',
        topic: 'Pishina',
        title: 'Pishina është vetëm juaja.',
      },
      {
        time: '15:00',
        name: 'Pasditja',
        topic: 'Jeta jashtë',
        title: 'Hije, skarë dhe hamak.',
      },
      {
        time: '19:30',
        name: 'Ora e artë',
        topic: 'Nga lart',
        title: 'Vila nga lart.',
      },
      {
        time: '21:00',
        name: 'Mbrëmja',
        topic: 'Brenda',
        title: 'Ndizni oxhakun.',
      },
      {
        time: '23:00',
        name: 'Nata',
        topic: 'Datat dhe vendi',
        title: 'Kur vini?',
      },
    ],
    filmCaption: 'Villa Ada nga lart, në perëndim të diellit.',
    sleepsTitle: 'Kush fle ku',
    rooms: 'Dy dhoma gjumi, një banjo e plotë dhe një tualet shtesë.',
    morningAlt:
      'Dhomë gjumi nën trarë të errët druri, me dritën e mëngjesit në dritare',
    poolAlt:
      'Pishina në mesditë, me shkallët e kopshtit, hamakun dhe shtëpinë pas bredhave',
    loungeAlt: 'Salloni i mbuluar në hije, me sallonin e brendshëm pas xhamit',
    fireAlt: 'Zjarr në oxhakun prej guri, me dru të prera të vendosura poshtë',
    livingAlt: 'Salloni në mbrëmje, me dritat ndezur dhe borë jashtë dritareve',
    livingCaption: 'Në dhjetor, me zbukurimet e festave.',
    grillAlt: 'Skarë me tulla, me tavolinë pune dhe lavaman nën strehë druri',
    nightAlt: 'Xhakuzi me avull nën drita, me saunën e ndriçuar pranë',
    nightCaption: 'Xhakuzi dhe sauna në një natë dhjetori.',
    whatsappCta: 'Na shkruani në WhatsApp',
    whatsappText: 'Përshëndetje Villa Ada, kam një pyetje për vilën.',
    call: 'Telefononi',
  },
  aerial: {
    choose: 'Prekni një vend për ta parë.',
    planAlt:
      'Villa Ada nga ajri në perëndim: shtëpia lart, pishina poshtë, sauna dhe xhakuzi majtas',
    places: {
      pool: {
        pin: 'Pishina',
        name: 'Pishina',
        text: 'Private, me shezlongë në njërën anë.',
        alt: 'Pishina në perëndim të diellit, me hamakun dhe xhakuzin prapa',
      },
      hotTub: {
        pin: 'Xhakuzi',
        name: 'Xhakuzi',
        text: 'Pranë saunës, me pamje nga hamaku dhe kopshti.',
        alt: 'Pamje nga xhakuzi drejt hamakut dhe sallonit të mbuluar',
      },
      sauna: {
        pin: 'Sauna',
        name: 'Sauna',
        text: 'E veshur me dru, me dritare nga kopshti.',
        alt: 'Brenda saunës: stola druri, gurë të nxehtë dhe dritare',
      },
      lounge: {
        pin: 'Salloni',
        name: 'Salloni pranë pishinës',
        text: 'Ulëse të mbuluara, pak hapa nga uji.',
        alt: 'Ulëse të mbuluara, me pishinën dhe shezlongët përballë',
      },
      grill: {
        pin: 'Skara',
        name: 'Skara',
        text: 'Me tulla, tavolinë pune, lavaman dhe tryezë nën strehë.',
        alt: 'Skara me tulla nën bredha',
      },
      house: {
        pin: 'Shtëpia',
        name: 'Shtëpia',
        text: 'Sallon me oxhak, kuzhinë e pajisur plotësisht dhe dy dhoma gjumi.',
        alt: 'Salloni me oxhak, me kuzhinën prapa',
      },
    },
  },
  footer: {
    intro: ['Streha juaj e vogël.', 'Vetëm pak jashtë Prishtinës.'],
    backToTop: 'Kthehu lart',
    copyright: 'Villa Ada',
    closing: 'Pishinë private. Mikpritje e ngrohtë. Ditë të qeta.',
  },
  images: {
    hero: 'Pishina private e Villa Ada, e rrethuar me gjelbërim dhe hapësira të jashtme',
    exterior:
      'Pishina, xhakuzi dhe sauna private e Villa Ada nën hijen e pemëve të rritura',
    bedroomFour: 'Dhoma e parë me hapësirë fjetjeje për katër mysafirë',
    kitchen: 'Kuzhina e pajisur plotësisht dhe tryeza e ushqimit brenda',
    bathroom: 'Banjo e plotë me dush pa prag dhe ndarje xhami',
    gallery: [
      'Pishina private dhe kopshti në Villa Ada',
      'Xhakuzi privat pranë pishinës',
      'Brendësia e saunës private prej druri',
      'Hapësira e mbuluar për ulje pranë pishinës',
      'Pishina, sauna dhe xhakuzi në kopsht',
      'Salloni i mbuluar në ambientin e jashtëm',
      'Zona e skarës me tulla jashtë',
      'Salloni me oxhak të brendshëm',
      'Salloni që hapet drejt pishinës',
      'Dhoma e Villa Ada me hapësirë për katër mysafirë',
      'Dhoma dyshe në Villa Ada',
      'Kuzhina e pajisur plotësisht dhe hapësira e ngrënies',
      'Banjo e plotë me dush pa prag',
      'Hyrja e Villa Ada me mur me tulla të ekspozuara',
      'Salloni i hapur me oxhakun dhe kuzhinën në sfond',
      'Kuzhina me mur me tulla të ekspozuara dhe karrocë shërbimi prej druri',
      'Drita zbukuruese në dritare, lugina nën borë në muzg',
      'Xhakuzi me avull në një natë dimri, nën mbishkrimin Villa Ada',
      'Sauna e ndriçuar ngrohtë në një natë dimri',
      'Pishina e ndriçuar natën, kopshti nën borë',
      'Bredha me borë dhe shkallët e kopshtit natën',
      'Salloni i mbuluar pas borës së freskët',
    ],
  },
  notFound: {
    title: 'Kjo faqe nuk është këtu.',
    body: 'Adresa mund të ketë ndryshuar. Vila është aty ku ishte.',
    home: 'Kthehu te Villa Ada',
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, sq };

export const localePaths: Record<Locale, '/' | '/en'> = {
  en: '/en',
  sq: '/',
};
