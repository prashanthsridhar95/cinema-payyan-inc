import { Images } from "./assets/assets";

/* Reel covers live in src/assets/reels/<film>_<instagramCode>.webp */
const covers = import.meta.glob("./assets/reels/*.webp", { eager: true, import: "default" }) as Record<string, string>;
const cover = (file: string): string => {
  const url = covers[`./assets/reels/${file}.webp`];
  if (!url) throw new Error(`Missing reel cover: ${file}`);
  return url;
};

const ig = (code: string) => `https://www.instagram.com/p/${code}/`;

export type Reel = {
  id: string;
  title: string;      // short headline shown on the card
  note: string;       // one-line context
  date: string;       // display date ("" to hide)
  img: string;
  href: string;
  kind: "reel" | "photo" | "youtube";
};

export type Campaign = {
  id: string;
  film: string;
  tagline: string;    // what Cinemapayyan did, in one line
  credits: string;    // director / music etc.
  reels: Reel[];
};

/* ─────────────────────────── NOW PROMOTING ─────────────────────────── */

export const APPA_KUTTY_REEL: Reel = {
  id: "DfPuT4JT4Ko",
  title: "Method Mannan vs. Dance",
  note: "Vijay Antony takes on the dance floor, Preethi Asrani goes solo. Idea by Abishek Raaja.",
  date: "Nov 2026",
  img: cover("appakutty_DfPuT4JT4Ko"),
  href: ig("DfPuT4JT4Ko"),
  kind: "reel",
};

/* ─────────────────────────── FEATURED: DOROTHY ─────────────────────────── */

export const DOROTHY: Campaign = {
  id: "dorothy",
  film: "DOROTHY",
  tagline: "Regional marketing: single launch, an OST concert and a TIFF moment",
  credits: "A Karthik Subbaraj film · Music by Ilaiyaraaja",
  reels: [
    { id: "DcS9AAhzDEz", title: "Wedding Paattu, Remixed", note: "Teasing #KalyanaVirundhu, the first single", date: "Aug 21, 2026", img: cover("dorothy_DcS9AAhzDEz"), href: ig("DcS9AAhzDEz"), kind: "reel" },
    { id: "DcWV4A_Gg8q", title: "First Single Launch", note: "#KalyanaVirundhu launch at Sethu Institute, storm and all", date: "Aug 22, 2026", img: cover("dorothy_DcWV4A_Gg8q"), href: ig("DcWV4A_Gg8q"), kind: "photo" },
    { id: "DcaocZPPB45", title: "Kalyana Virundhu Is a Rage", note: "The single takes over", date: "Aug 24, 2026", img: cover("dorothy_DcaocZPPB45"), href: ig("DcaocZPPB45"), kind: "reel" },
    { id: "DcpzcyoTGBR", title: "Muthumani Night", note: "A magical night, captured by Vicky PS and team", date: "Aug 29, 2026", img: cover("dorothy_DcpzcyoTGBR"), href: ig("DcpzcyoTGBR"), kind: "reel" },
    { id: "Dcq6IU_hvTU", title: "Campus Tour: Perambalur", note: "Team Dorothy at DS University", date: "Aug 30, 2026", img: cover("dorothy_Dcq6IU_hvTU"), href: ig("Dcq6IU_hvTU"), kind: "reel" },
    { id: "Dc0nLPzP3C6", title: "Muthumani BTS", note: "An unforgettable day, behind the scenes", date: "Sep 3, 2026", img: cover("dorothy_Dc0nLPzP3C6"), href: ig("Dc0nLPzP3C6"), kind: "reel" },
    { id: "Dc5qTA8zpxc", title: "Dorothy OST Concert", note: "Curated by Abishek Raaja, executed by Umesh", date: "Sep 5, 2026", img: cover("dorothy_Dc5qTA8zpxc"), href: ig("Dc5qTA8zpxc"), kind: "reel" },
    { id: "Dc8slKTTDBH", title: "A Legacy-Filled Show", note: "The OST concert, with Archana Chandhoke on stage", date: "Sep 6, 2026", img: cover("dorothy_Dc8slKTTDBH"), href: ig("Dc8slKTTDBH"), kind: "reel" },
    { id: "DdLeFxfzNB0", title: "Off to TIFF", note: "#KalyanaVirundhu goes to the Toronto International Film Festival", date: "Sep 12, 2026", img: cover("dorothy_DdLeFxfzNB0"), href: ig("DdLeFxfzNB0"), kind: "reel" },
    { id: "DdghVRXzmlS", title: "Road Show, Done", note: "Dorothy road show completed, after gruelling sleepless nights for the team", date: "Sep 20, 2026", img: cover("dorothy_DdghVRXzmlS"), href: ig("DdghVRXzmlS"), kind: "reel" },
    { id: "DdjCXE4zcFp", title: "First Reactions", note: "Audiences walking out of the masterpiece", date: "Sep 21, 2026", img: cover("dorothy_DdjCXE4zcFp"), href: ig("DdjCXE4zcFp"), kind: "reel" },
    { id: "DdvDPD-Tzi6", title: "Full Circle with KS", note: "From interviewing Karthik Subbaraj to regional marketing head", date: "Sep 25, 2026", img: cover("dorothy_DdvDPD-Tzi6"), href: ig("DdvDPD-Tzi6"), kind: "reel" },
  ],
};

/* ─────────────────────────── PORTFOLIO ─────────────────────────── */

export const CAMPAIGNS: Campaign[] = [
  {
    id: "toxic",
    film: "TOXIC",
    tagline: "The pre-release event, from build-up to the big night",
    credits: "With Renaissance Events",
    reels: [
      { id: "DcTxcdaP8Ob", title: "Getting Ready, Maamey", note: "Sambava Sunday: the pre-release event is on", date: "Aug 21, 2026", img: cover("toxic_DcTxcdaP8Ob"), href: ig("DcTxcdaP8Ob"), kind: "reel" },
      { id: "DcYShCuvnJc", title: "Sambava Sunday → Mass Monday", note: "Dates might change, not the power of #Toxic", date: "Aug 23, 2026", img: cover("toxic_DcYShCuvnJc"), href: ig("DcYShCuvnJc"), kind: "reel" },
      { id: "DceP-a1yf1A", title: "A Whirlwind of a Day", note: "Thank you to Karthik KRG, the crew and family who made the event happen", date: "Aug 25, 2026", img: cover("toxic_DceP-a1yf1A"), href: ig("DceP-a1yf1A"), kind: "reel" },
      { id: "Dcdw1a-P4ty", title: "Morattu BTS", note: "Behind the scenes of the event, by Vicky PS and team", date: "Aug 25, 2026", img: cover("toxic_Dcdw1a-P4ty"), href: ig("Dcdw1a-P4ty"), kind: "reel" },
    ],
  },
  {
    id: "sardar2",
    film: "SARDAR 2",
    tagline: "The first-ever PSA tie-up for a Tamil film, and a campaign built around it",
    credits: "Directed by P.S. Mithran · Starring Karthi",
    reels: [
      { id: "DbUvO5jix5H", title: "First-Ever PSA Tie-Up", note: "Calling the shots for Karthi, with Prince Pictures and PVR Cinemas", date: "Jul 27, 2026", img: cover("sardar2_DbUvO5jix5H"), href: ig("DbUvO5jix5H"), kind: "reel" },
      { id: "Dcq27JuPKYN", title: "Sardar 2 Square Table", note: "Creative direction by Abishek Raaja", date: "Aug 30, 2026", img: cover("sardar2_Dcq27JuPKYN"), href: ig("Dcq27JuPKYN"), kind: "reel" },
      { id: "DcyeRx1Bq0x", title: "Campus Tour: Perambalur", note: "Sardar 2 promotion at DS University", date: "Sep 2, 2026", img: cover("sardar2_DcyeRx1Bq0x"), href: ig("DcyeRx1Bq0x"), kind: "reel" },
      { id: "Dc5tesGT3z5", title: "Concept to Screen", note: "Conceptualised, directed and produced by Abishek Raaja", date: "Sep 5, 2026", img: cover("sardar2_Dc5tesGT3z5"), href: ig("Dc5tesGT3z5"), kind: "reel" },
    ],
  },
  {
    id: "retro",
    film: "RETRO",
    tagline: "A behind-the-scenes comic, and the review that started the conversation",
    credits: "A Karthik Subbaraj film · Starring Suriya",
    reels: [
      { id: "retro-comic", title: "Retro BTS Comic", note: "The making of Retro, drawn panel by panel", date: "", img: Images.ComicCOverimg, href: "https://www.instagram.com/reel/DJTP1Aiz1ps/", kind: "reel" },
      { id: "retro-review", title: "Retro: The Review", note: "The Open Pannaa special on Retro", date: "", img: Images.RetroImg, href: "https://youtu.be/mp8e0SBS4d4", kind: "youtube" },
    ],
  },
];
