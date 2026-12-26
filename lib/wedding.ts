import { DEFAULT_ORDER } from "./sections";
import type { CustomFont, FontRole, Sizes } from "./theme";
// ─────────────────────────────────────────────────────────────
//  ALL INVITATION CONTENT LIVES HERE — edit this file per client.
// ─────────────────────────────────────────────────────────────

export const defaultWedding = {
  // The couple's lettering reads "Ivanne and Claudine": the site shows the groom first.
  groom: "Ivanne",
  bride: "Claudine",
  groomFull: "Ivanne Biason",
  brideFull: "Claudine Tamayo",
  monogram: ["I", "C"] as [string, string],
  monogramImage: "/monogram/monogram-web.png", // shape-only PNG used as a CSS mask (made from monogram.webp)
  // the couple's names as lettering (loader, envelope card, hero); "" = typed names instead (made from CoupleName.png)
  nameImage: "/monogram/couple-name.webp",
  // white lettering for the dark loading screen and the hero photo (made from CoupleName.png); "" = nameImage
  nameImageLight: "/monogram/couple-name-light.webp",
  hashtag: "#IvAndClaudineWedding", // the couple's wedding hashtag ("" hides it)

  // ISO date with Philippine timezone offset (+08:00) — ceremony at 9:00 AM, reception from 12:00 NN
  dateISO: "2027-03-20T09:00:00+08:00",
  dateLabel: "March 20, 2027",
  endISO: "2027-03-20T15:30:00+08:00", // after the send-off (for search engines' event listing)

  meta: {
    title: "Ivanne & Claudine · March 20, 2027 · Wedding Invitation",
    description: "Together with their families, Ivanne & Claudine joyfully invite you to celebrate their wedding on Saturday, March 20, 2027 — ceremony at 9:00 AM at the Metropolitan Cathedral Parish of St. John the Evangelist, Dagupan City, and reception at 12:00 PM at The Village Royale, Calasiao, Pangasinan. Open your invitation and kindly RSVP by February 20, 2027.",
    // link preview shown in Messenger, Viber, WhatsApp, iMessage… (og/LinkPreview.png)
    image: "/og/LinkPreview.png",
    imageWidth: 1734, // the real size of the picture above, sent with the preview so apps can lay it out before loading it
    imageHeight: 907,
  },

  // Background music (starts on page load, or on the first tap if the browser blocks sound; loops)
  music: "/audio/elijah%20woods%20-%2024%207%2C%20365%20(Lyrics)%20(1).mp3",

  // Ceremony at the cathedral, reception at The Village Royale (components/Venues.tsx shows them as two venues).
  ceremony: {
    label: "Ceremony",
    name: "Metropolitan Cathedral Parish of St. John the Evangelist",
    address: "Burgos St, Downtown District, Dagupan City, Pangasinan",
    time: "9:00 AM",
    image: "ceremony",
    images: ["/images/details/ceremony.webp", "/images/details/ceremony%20(2).webp"] as string[],
    mapUrl: "https://maps.app.goo.gl/gyVBV2CdvQ4KgAC87",
  },
  reception: {
    label: "Reception",
    name: "The Village Royale",
    address: "Bued, Calasiao, Pangasinan, Philippines",
    time: "12:00 PM",
    image: "reception",
    images: ["/images/details/reception%20(1).webp", "/images/details/reception%20(2).webp"] as string[],
    mapUrl: "https://maps.app.goo.gl/DqfzZCzJHT76Z1vh8",
  },

  // Save the Date film (YouTube), shown right after the calendar. Paste any YouTube link in the dashboard.
  // thumbnail: picture shown before playing (empty = YouTube's own thumbnail)
  video: {
    url: "https://youtu.be/gUJPvmIW-xE", // "" hides the section
    thumbnail: "/images/landscape/couples%20(4).webp",
    eyebrow: "A little film for you",
    title: "Save the Date",
  },

  // Love story timeline (after the video). Each chapter: when, title, text and a photo. Edit in the dashboard.
  loveStory: {
    eyebrow: "Our love story",
    title: "Guided by His Grace",
    intro: "“This is the day the Lord has made; let us rejoice and be glad in it.” — Psalm 118:24",
    chapters: [
      { when: "July 5, 2021", title: "A Meeting in the Lobby", image: "/images/portrait/couples%20(10).webp",
        text: "We first met on July 5, 2021, in the lobby of a building. He was there as her financial advisor — neither of us knew that a simple appointment would be the beginning of something far greater than either of us had planned." },
      { when: "In His time", title: "Patience & Faith", image: "/images/portrait/couples%20(12).webp",
        text: "What began as conversations about the future slowly became a friendship, and the friendship became something more. We learned to wait, to pray, and to trust that God was writing our story. “I am the Lord; in its time I will do this swiftly.” — Isaiah 60:22" },
      { when: "June 1, 2022", title: "Officially Us", image: "/images/portrait/couples%20(15).webp",
        text: "On June 1, 2022, we officially began our relationship — a journey guided by God, held together by faith, patience and grace, through every season since." },
      { when: "March 20, 2027", title: "Forever Begins", image: "/images/portrait/couples%20(18).webp",
        text: "“I have found the one whom my soul loves.” — Song of Solomon 3:4. On March 20, 2027, before God, our families and our dearest friends, we will say “I do” — and we would love for you to be there." },
    ] as StoryChapter[],
  },

  // Order of the day (edit times in the dashboard)
  schedule: [
    { time: "8:00 AM", label: "Entourage Assembly", place: "Metropolitan Cathedral Parish of St. John the Evangelist", icon: "entourage-call" },
    { time: "8:30 AM", label: "Guest Arrival", place: "Metropolitan Cathedral Parish of St. John the Evangelist", note: "Kindly be seated 30 minutes before the ceremony", icon: "guests-arrive" },
    { time: "9:00 AM", label: "Wedding Ceremony", place: "Metropolitan Cathedral Parish of St. John the Evangelist", icon: "ceremony" },
    { time: "10:30 AM", label: "Photo Session", icon: "photos" },
    { time: "12:00 PM", label: "Program Proper", place: "The Village Royale", icon: "program" },
    { time: "12:30 PM", label: "Wedding Lunch", place: "The Village Royale", icon: "feast" },
    { time: "1:30 PM", label: "Cake Cutting", icon: "cake" },
    { time: "2:00 PM", label: "First Dance & Party", icon: "dance" },
    { time: "3:00 PM", label: "Send-Off", icon: "sendoff" },
  ] as { time: string; label: string; place?: string; note?: string; icon?: string }[], // place = location (shown in italic under the moment)

  // Where to Stay: recommended hotels for out-of-town guests (the section hides itself when the list is empty)
  accommodation: {
    eyebrow: "For Our Out-of-Town Guests",
    title: "Where to Stay",
    intro:
      "Travelling from afar to celebrate with us? We are so grateful, and we want you to rest well.",
    note: "Rooms may fill up around the wedding date, so we suggest booking early. If you need any help planning your stay, don’t hesitate to reach out to us.",
    hotels: [] as Hotel[],
  },

  // "Explore": sights near the ceremony and reception, for guests staying a day or two.
  explore: {
    eyebrow: "While You’re in Town",
    title: "Explore Pangasinan",
    intro: "Staying a little longer? Here are a few places we love near the cathedral and the reception.",
    spots: [] as Spot[],
  },

  // Color motif: warm browns and blush
  motif: [
    { name: "Deep Cocoa", hex: "#835643" },
    { name: "Terracotta", hex: "#C48C73" },
    { name: "Beige Taupe", hex: "#CBAFA1" },
    { name: "Dusty Blush", hex: "#E3CAC5" },
    { name: "Warm Ivory", hex: "#F2E9E2" },
  ],

  dressCode: {
    subtitle: "Soft · Romantic · Dreamy", // under the title (the motif's name); "" = none
    guideImage: "/images/details/guest-attire.webp", // attire illustration under the banner; "" = none
    showGuide: true,
    kind: "Strictly Formal", // heading above the color circles; "" = none
    showMotif: true, // the color circles
    paletteImage: "/images/details/palette.webp", // shown instead of the color circles; "" = use the circles
    intro: "Come dressed in formal attire in our soft, romantic palette of dusty rose, blush, champagne, beige and taupe. We kindly ask that you skip casual wear and white, which we save for the bride.", // "" = none
    showGroups: true, // the dress groups (all start closed; tap to open)
    groups: [
      {
        title: "Principal Sponsors",
        gentlemen: "A cream or ivory barong Tagalog with black trousers and black leather shoes",
        ladies: "A floor-length gown in champagne or soft nude, in satin or chiffon",
        colors: ["#E2C3A6", "#F5E8DA", "#1C1A18", "#6B1E22"],
        image: "/images/details/sponsors.webp",
        hidden: false,
      },
      {
        title: "Secondary Sponsors",
        gentlemen: "Beige or sand-toned suits, white dress shirt, brown accessories and brown leather shoes",
        ladies: "Formal floor-length satin gowns in taupe, champagne, nude and ivory cream",
        colors: ["#A88B7A", "#D8C3A5", "#E3C9B5", "#F3EAD9"],
        image: "/images/details/secondary-sponsors.webp",
        hidden: false,
      },
      {
        title: "Bridesmaids & Groomsmen",
        gentlemen: "Champagne beige or warm sand suits, white shirt, chocolate brown necktie, matching pocket square and brown shoes",
        ladies: "Floor-length chocolate brown or dark mocha gowns",
        colors: ["#5C3A2E", "#835643", "#D8C3A5", "#E6D5BE"],
        image: "/images/details/bridesmaid-groomsmen.webp",
        hidden: false,
      },
      {
        title: "Guests",
        gentlemen: "A long-sleeved dress shirt in dusty rose, cream, beige or taupe, tailored trousers in a warm neutral and brown leather shoes. A jacket is welcome but not required.",
        ladies: "A floor-length or midi gown in a soft, flowing fabric like satin or chiffon, in dusty rose, blush, champagne, beige or taupe.",
        colors: ["#CD9D8A", "#E5C5B9", "#DDCABB", "#D2B8A4", "#AF947F"],
        image: "/images/details/guest-attire.webp",
        hidden: false,
      },
    ] as DressGroup[],
  },

  // Personal letter shown when the link has ?to=<slug> (slug = full name, lowercased, dashes).
  // See /invites for every guest's personal link. The Entourage section is built from the invites
  // (role → group) and shows only Approved people.
  letter: {
    lines: [
      "Yes, you read that right!",
      "As we count down the days to saying “I do,” we keep thinking about the people who have loved us, guided us and cheered us on — the ones we want closest to us when that moment comes.",
      "You are one of them.",
    ],
    // a short paragraph for each kind of role, shown just before the question ({nickname} works here too)
    notes: {
      sponsors: "Our day would not be complete without you walking down the aisle with us.",
      honor: "You have been there through every chapter of our story. There is no one we would rather have standing right beside us when we say “I do.”",
      squad: "You have filled our lives with laughter, support and so many memories. Our day would not be complete without you walking down the aisle with us.",
      little: "We have a very special job for you on our wedding day, and we can’t wait to see you walk down the aisle!",
      special: "You hold a special place in our hearts, and we would be honored to have you play a part in our ceremony.",
    },
    signoff: "With love,",
    // message the dashboard pre-fills when you share someone's link. {nickname} {name} {role} {couple} {link}
    shareMessage:
      "Hi {nickname}! 💌\n\n{couple} have a special question for you. Open your personal invitation here:\n{link}",
  },
  // Roles you add in the dashboard (Personal Invites → Roles), each with its own heading in the Entourage.
  // label = heading on the site, ask = the "Will you be …?" text. e.g. { label: "Candle Sponsors", ask: "our candle sponsor" }
  customRoles: [] as CustomRole[],
  // the line under "The Entourage" heading: the two families' surnames ("" = none)
  entourageFamilies: "",
  // The approved Entourage. The "Invites" tab of the Google Sheet (lib/content.ts) wins as soon as it has anyone in it;
  // while it is empty, this list is shown. Principal Sponsors: one person per line, Ninong (gentlemen, left) and Ninang (ladies, right); a Ninong followed
  // by a Ninang share a row as a couple, anyone else sits alone on their own side. Order = the printed entourage.
  invites: [
    { name: "Randy J. Legaspi", nickname: "", role: "Ninong", status: "approved" },
    { name: "Armida K. Dizon", nickname: "", role: "Ninang", status: "approved" },
    { name: "Charisma T. Que", nickname: "", role: "Candle Sponsor", status: "approved" },
    { name: "Jommel B. Cenisan", nickname: "", role: "Candle Sponsor", status: "approved" },
    { name: "Gerald Paragas", nickname: "", role: "Veil Sponsor", status: "approved" },
    { name: "Marvic Aquino", nickname: "", role: "Cord Sponsor", status: "approved" },
    { name: "Grace T. Dela Cruz", nickname: "", role: "Cord Sponsor", status: "approved" },
    { name: "John Paul Ubando", nickname: "", role: "Best Man", status: "approved" },
    { name: "Greseny T. Dela Cruz", nickname: "", role: "Matron of Honor", status: "approved" },
    { name: "Harold Karl Balolong", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Trisha Mae B. Tamayo", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Geraldine Mae B. Tamayo", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Angel Mae B. Tamayo", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Alayssa Mae B. Tamayo", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Chen Chen T. Calzo", nickname: "", role: "Bridesmaid", status: "approved" },
  ] as Invite[],
  // Shown under the Entourage, each person with their part (not personal invites: some also have a role above).
  crew: [] as CrewGroup[],

  invitation:
    "We invite you to join us as we receive the blessing of God on our marriage and share the joy of this beautiful beginning of our life together.",

  rsvp: {
    deadline: "February 20, 2027",
    // "A note on guests"
    message:
      "Our wedding is strictly by invitation, and a plus one is by invitation only. Kindly confirm your attendance through this website on or before February 20, 2027. For questions, please reach out to Ivanne or Claudine.",
    maxGuests: 1,
    // "input": guests type their own name. "search": guests find their name in the guest list below
    // (encoded in the dashboard) and confirm pax, phone number and message. The list never reaches the browser.
    mode: "input" as RsvpMode,
    guestList: [] as GuestEntry[],
    // wishes wall below the RSVP: guests' messages, newest first
    showWishes: true,
    hiddenWishes: [] as string[], // submittedAt of messages hidden from the dashboard
  },

  // Reception seating, set in the dashboard (RSVP Responses). Guests look themselves up at /table
  // (the QR code at the venue door). Keyed by the guest's name, slugified, so a re-sent RSVP keeps its table.
  seating: {
    tables: {} as Record<string, string>,
    note: "Our ushers will be happy to help you find your seat.",
  },

  // "Wedding Reminders" (the reminders section): a row of small photos, then short titled notes. Add, edit and reorder them in the dashboard (Reminders).
  reminders: {
    title: "Wedding Reminders",
    intro: "A few notes to help everyone enjoy our celebration.",
    photos: [
      "/images/portrait/couples%20(20).webp", "/images/portrait/couples%20(24).webp",
      "/images/portrait/couples%20(28).webp", "/images/portrait/couples%20(32).webp",
    ] as string[],
    items: [
      { title: "Unplugged Ceremony", text: "We kindly ask for minimal photography during the ceremony, and please avoid blocking our official photographers. Feel free to take pictures after the vows and share them with #IvAndClaudineWedding." },
      { title: "Strictly Formal", text: "Please come in formal attire in our wedding colors. No casual clothes, no casual shoes, and kindly avoid white-colored attire." },
      { title: "Arrival", text: "Kindly arrive at the cathedral by 8:30 AM. The wedding ceremony begins at 9:00 AM." },
      { title: "Reception", text: "After the ceremony, join us at The Village Royale for lunch, laughter and dancing." },
      { title: "Seating", text: "All guests will have assigned seats. Kindly follow your assigned seat — our ushers will be happy to help you." },
      { title: "Plus One", text: "Our wedding is strictly by invitation. A plus one is by invitation only." },
      { title: "Adults Only", text: "While we love your little ones, we have decided to make our special day an adults-only event. Thank you for understanding and celebrating with us." },
      { title: "Parking", text: "Parking is available at both the cathedral and the reception venue." },
      { title: "RSVP", text: "Kindly confirm your attendance through our website on or before February 20, 2027." },
    ] as { title: string; text: string }[],
  },

  thanks: {
    title: ["Thank You,", "from the bottom of our hearts."],
    body:
      "Thank you for being part of our special day and for celebrating this beautiful milestone with us. Your presence and love mean so much to us and are truly the greatest gifts we could ask for.",
  },

  gifts: {
    intro:
      "Your presence at our wedding is already the greatest gift we could ask for. However, should you wish to give us something more, a monetary gift would be greatly appreciated as we begin this new chapter of our lives together.\n\nThank you for being part of our love story. Your love and generosity mean so much to us.",
    // accountNumber may be masked ("****7060"): it is then shown as is, without a "Copy number" button
    accounts: [] as { bank: string; accountName: string; accountNumber: string; qr: string }[], // the section hides itself until an account is added
  },

  // Wedding playlist: a few favourite songs (YouTube links). Playing one pauses the background song; pausing or
  // stopping the playlist lets the background song carry on. The section hides itself until a valid link is added.
  playlist: {
    intro: "A few of the songs that carried us here. Press play — the background music will wait for you.",
    songs: [] as { title: string; artist: string; url: string }[],
  },

  // Snap & Share: page QR, share buttons and guest photo uploads (saved privately to a "Guest Photos" Drive folder).
  // albumUrl (optional): a shared album link (Google Photos / Drive) shown as "Open the shared album".
  // Snap & Share section. Each part can be switched off in the dashboard (Photos & Video → Snap & Share).
  snap: {
    eyebrow: "Snap & Share",
    title: "Capture the Moments",
    intro: "Scan to open our invitation, share it with family and friends, and send us the photos you take on our day.",
    albumUrl: "",
    scan: true, // QR code + "Save QR"
    share: true, // share buttons, copy link, hashtag
    uploads: true, // guests send their photos
  },

  // "Shared Moments": photos guests sent from Snap & Share, shown on the site (dashboard → Snap & Share).
  // The section appears on its own as soon as there is a guest photo to show (and stays away while there is none).
  moments: {
    enabled: true, // false = never on the site
    approval: false, // true = only photos marked "Show" appear; false = every upload appears unless marked "Hide"
    eyebrow: "From our guests",
    title: "Shared Moments",
    intro: "Our day through your eyes — thank you for every photo you sent us.",
    count: "{n} photos shared", // the little badge under the intro ({n} = number of photos; empty = hidden)
    byLabel: "Shared by", // above the guest's name on each print (empty = just the name)
    cta: "Share your photos", // button under the wall, to Snap & Share's upload (empty = no button)
  },

  // Page layout: order of the sections between the hero and the footer, and which are switched off.
  layout: {
    order: [...DEFAULT_ORDER] as string[],
    hidden: ["stay", "explore"] as string[], // Where to Stay / Explore: no hotels or places listed for this wedding
    // sections left out on personal invite links (?to=…). RSVP by default: their Yes/No on the letter is their reply.
    inviteHidden: ["rsvp"] as string[],
  },

  // Fonts & colours (dashboard → Fonts & Colors). Empty = the original design. See lib/theme.ts.
  theme: {
    fonts: { display: "", body: "", script: "" } as Partial<Record<FontRole, string>>,
    customFonts: [] as CustomFont[],
    colors: {} as Record<string, string>,
    sizes: {} as Sizes, // text sizes per part of the site, in % (Fonts & Colors → Text sizes)
  },

  // Opening screen (the envelope). Dashboard → Opening. Names, date, time and venue come from the other tabs.
  opening: {
    loaderTitle: "Counting down…",
    loaderReady: "Almost ready for",
    loaderCraft: "Crafting your invitation experience",
    loaderSeconds: 12, // how long the loading screen plays before "You are invited" (12–20 seconds)
    loaderPercent: true, // 0–100% under the progress bar
    youAre: "You are",
    invitedWord: "Invited!",
    openButton: "Open Invitation",
    eyebrow: "Together with their families",
    hint: "Tap the seal to open",
    invited: "You are invited",
    to: "to the wedding of",
    showTime: true,
    showVenue: true,
    // lower part of the card (seen while it is drawn out, and when it pops up on "View Invitation")
    cardNote: "Reception to follow at", // the church is named above it on the card; the resort below
    showReception: true,
    cardClosing: "We can't wait to celebrate with you",
    showHashtag: true,
    button: "View Invitation",
    countdown: true, // the "52 more days to go" line on the loading screen
    countText: "to go", // "48 days to go"
    todayText: "Today is the day",
    // handwritten captions on the 12 collage prints (only the polaroids — 1, 3, 5, 7, 8, 10, 12 — show one)
    captions: ["first chapter", "", "you & me", "", "forever", "", "us, always", "", "", "♡", "", "03 · 20 · 27"] as string[],
    bouquet: "/decoration/corner-deco.webp", // transparent image over an envelope corner; "" = none (see BOUQUETS in lib/opening.ts)
    bouquetSide: "left" as "left" | "right",
    seal: "/monogram/seal.webp", // wax seal picture (cracks in two on opening); "" = the drawn seal in the envelope colours
    dust: true, // a few faint drifting specks on "You are invited"
    colors: {} as Record<string, string>, // envelope / liner / seal colours, see lib/opening.ts ({} = original)
  },

  // Every photo on the site. Local defaults live in /public/images; dashboard uploads become /api/photo/<driveId>.
  // m = portrait crop for phones, d = landscape crop for desktop (either may be missing).
  photos: {
    slots: {
      hero: { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      savedate: { m: "/images/portrait/couples%20(88).webp", d: "/images/portrait/couples%20(88).webp" },
      ceremony: { d: "/images/ceremony-d.webp" },
      reception: { d: "/images/reception-d.webp" },
      stay: { m: "/images/portrait/couples%20(3).webp", d: "/images/landscape/couples%20(3).webp" },
      dresscode: { m: "/images/portrait/couples%20(46).webp", d: "/images/portrait/couples%20(46).webp" },
      entourage: { m: "/images/entourage-m.webp", d: "/images/entourage-d.webp" },
      rsvp: { m: "/images/rsvp-m.webp", d: "/images/rsvp-d.webp" },
      thanks: { m: "/images/thanks-m.webp", d: "/images/thanks-d.webp" },
      card: { d: "/images/landscape/couples%20(13).webp" },
      // opening: loading-screen and "You are invited" backgrounds, and the Month / Day / Year cards
      loader: { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      invite: { m: "/images/savedate-m.webp", d: "/images/savedate-d.webp" },
      envLeft: { m: "/images/portrait/couples%20(13).webp" },
      envRight: { m: "/images/portrait/couples%20(15).webp" },
      envCenter: { m: "/images/portrait/couples%20(6).webp" },
    } as Record<PhotoSlotKey, PhotoSlot>,
    // Save the Date top photo on phones: crossfades through these portrait photos (empty = use the slot above)
    savedateSlides: [
      "/images/portrait/couples%20(88).webp",
    ] as string[],
    gallery: [
      "/images/g1-m.webp", "/images/g2-d.webp", "/images/g3-m.webp", "/images/g4-d.webp",
      "/images/g5-m.webp", "/images/g6-d.webp", "/images/g7-m.webp", "/images/g8-d.webp",
      "/images/g9-m.webp", "/images/g10-d.webp", "/images/g11-m.webp", "/images/g12-d.webp",
    ] as string[],
    // hero background slideshow (crossfades in a loop); phone = portrait, computer = landscape.
    // Photos used in Save the Date are skipped automatically (components/Hero.tsx).
    heroSlides: [
      { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      { m: "/images/g1-m.webp", d: "/images/g2-d.webp" },
      { m: "/images/g3-m.webp", d: "/images/g4-d.webp" },
      { m: "/images/portrait/couples%20(4).webp", d: "/images/g6-d.webp" },
      { m: "/images/g7-m.webp", d: "/images/g8-d.webp" },
    ] as { m?: string; d?: string }[],
    // opening-screen collage: exactly 12 prints (positions are fixed in CSS .c1 … .c12)
    collage: Array.from({ length: 12 }, (_, i) => `/images/c${i + 1}.webp`) as string[],
  },
};

export type PhotoSlot = { m?: string; d?: string };
/** A recommended place to stay (Where to Stay section). credit/creditUrl: photo attribution, shown on the card. */
export type Hotel = { name: string; address: string; mapUrl: string; note?: string; images: string[]; credit?: string; creditUrl?: string; hidden?: boolean };
/** A place worth visiting near the venues (Explore section). credit/creditUrl: photo attribution, shown on the card. */
export type Spot = { name: string; kind?: string; distance?: string; address?: string; note?: string; images: string[]; mapUrl?: string; credit?: string; creditUrl?: string; hidden?: boolean };
/** One dropdown in the Dress Code section (Principal Sponsors, Guests, …). */
export type DressGroup = { title: string; gentlemen: string; ladies: string; colors: string[]; note?: string; image?: string; hidden?: boolean };
export type StoryChapter = { when: string; title: string; text: string; image: string; side?: "auto" | "left" | "right" };
/** Which side a chapter's photo sits on: alternating, unless the chapter sets it. */
export const photoSide = (c: StoryChapter, i: number): "left" | "right" =>
  c.side === "left" || c.side === "right" ? c.side : i % 2 ? "right" : "left";
export type RsvpMode = "input" | "search";
/** A name the couple encoded for the RSVP search, with the number of seats reserved for them. */
export type GuestEntry = { name: string; pax: number };
export type InviteStatus = "pending" | "approved" | "declined";
export type CustomRole = { label: string; ask: string };
/** People listed under the Entourage with their part (singers, musicians, coordinators). */
export type CrewGroup = { title: string; people: { name: string; part?: string }[] };
export type Invite = { name: string; nickname: string; role: string; status?: InviteStatus; respondedAt?: string };
export const photoSlotInfo = {
  hero: "Hero (top of the page)",
  savedate: "Save the Date background",
  ceremony: "Ceremony venue",
  reception: "Reception venue",
  stay: "Where to Stay banner",
  dresscode: "Dress Code banner",
  entourage: "Entourage banner",
  rsvp: "RSVP background",
  thanks: "Thank You background",
  card: "Invitation card (inside the envelope)",
  loader: "Loading screen background",
  invite: "“You are invited” background",
  envLeft: "Loading screen — Month card",
  envCenter: "Loading screen — Day card",
  envRight: "Loading screen — Year card",
} as const;
export type PhotoSlotKey = keyof typeof photoSlotInfo;

export type Wedding = typeof defaultWedding;

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function findInvite(w: Wedding, slug: string | null) {
  if (!slug) return undefined;
  return w.invites.find((i) => slugify(i.name) === slugify(slug));
}

/** Content for the browser: the RSVP guest list stays on the server (guests search it through /api/rsvp). */
export const forClient = <T extends Wedding>(w: T): T => ({ ...w, rsvp: { ...w.rsvp, guestList: [] } });

// Saved content wins; objects merge key by key so fields added later still get their defaults.
export function mergeContent<T>(base: T, saved: unknown): T {
  if (Array.isArray(base)) return (Array.isArray(saved) ? saved : base) as T;
  if (base && typeof base === "object") {
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return base;
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(saved as Record<string, unknown>)) {
      out[k] = k in out ? mergeContent(out[k], v) : v;
    }
    return out as T;
  }
  return (saved === undefined || saved === null ? base : saved) as T;
}
