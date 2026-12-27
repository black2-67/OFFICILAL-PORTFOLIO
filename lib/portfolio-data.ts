import { img } from "@/lib/images";
export type LinkIconName =
  | "MessageCircle"
  | "Link2"
  | "BookOpen"
  | "Mail"
  | "Globe"
  | "Code2"
  | "Smartphone"
  | "Sparkles"
  | "Shield"
  | "Flame"
  | "ExternalLink";

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface FeaturedSlide {
  id: string;
  kicker: string;
  title: string;
  caption: string;
  image: string;
}

export interface GalleryCardItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

export interface AxoCharacter {
  id: string;
  number: number;
  slug: string;
  name: string;
  title: string;
  line: string;
  story: string;
  image: string;
  logoUrl?: string;
  accent: string;
  isLeader?: boolean;
}

export interface PortfolioLink {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  icon: LinkIconName;
}

export interface SkillItem {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface PortfolioSettings {
  name: string;
  title: string;
  location: string;
  tagline: string;
  about: string;
  heroImage: string;
  whatsappUrl: string;
  email: string;
  featuredLabel: string;
  showroomTitle: string;
  showroomSubtitle: string;
  footerText: string;
  stats: StatItem[];
  featuredSlides: FeaturedSlide[];
  gallery: GalleryCardItem[];
  characters: AxoCharacter[];
  links: PortfolioLink[];
  skills: SkillItem[];
}

export const DEFAULT_PORTFOLIO_DATA: PortfolioSettings = {
  name: "WASI-BAJWA",
  title: "Developer & Creator",
  location: "Yazman, Pakistan",
  tagline:
    "Crafting dark, high-precision websites, mobile applications, and original digital worlds built with cinematic detail.",
  about:
    "I am WASI-BAJWA, a developer and creator based in Yazman, Pakistan. Over the years I have designed and shipped 200+ websites and 150+ Android apps alongside visual branding, UI systems, video editing, and original storytelling. Every project is built with sharp engineering, calm minimalism, and cinematic motion that feels unmistakably custom.",
  heroImage: img("/images/hero.jpg"), // REPLACE WITH YOUR IMAGE
  whatsappUrl: "https://wa.me/923288943410",
  email: "blackvenomsteel@gmail.com",
  featuredLabel: "WASI-BAJWA — Featured Work",
  showroomTitle: "AXO Family Showroom",
  showroomSubtitle: "18 Characters. One Root.",
  footerText: "© 2026 WASI-BAJWA · Made by THE-BOOGYMAN — SPONS BY DSP-AZHAN",

  stats: [
    { id: "websites", value: 200, suffix: "+", label: "Websites Made" },
    { id: "apps", value: 150, suffix: "+", label: "Apps Made" },
    { id: "characters", value: 18, suffix: "", label: "AXO Characters" },
    { id: "books", value: 18, suffix: "", label: "Story Books" },
  ],

  featuredSlides: [
    {
      id: "work-websites",
      kicker: "Websites",
      title: "High-Speed Web Architecture",
      caption: "200+ responsive sites engineered for speed, clarity, and visual impact.",
      image: img("/images/gallery/gallery-4.jpg"), // REPLACE WITH YOUR IMAGE
    },
    {
      id: "work-apps",
      kicker: "Android Apps",
      title: "Native & Modern Mobile Builds",
      caption: "150+ Android applications crafted with smooth UX and reliable performance.",
      image: img("/images/gallery/gallery-11.jpg"), // REPLACE WITH YOUR IMAGE
    },
    {
      id: "work-ui",
      kicker: "UI Design",
      title: "Dark Glass & Precision Systems",
      caption: "Calm, crisp interfaces inspired by cinema, depth, and tactile feedback.",
      image: img("/images/gallery/gallery-16.jpg"), // REPLACE WITH YOUR IMAGE
    },
    {
      id: "work-video",
      kicker: "Video Editing",
      title: "Cinematic Cuts & Motion",
      caption: "Atmospheric pacing, sound-synced transitions, and signature visual grading.",
      image: img("/images/gallery/gallery-15.jpg"), // REPLACE WITH YOUR IMAGE
    },
    {
      id: "work-branding",
      kicker: "Branding",
      title: "Identity & Emblem Craft",
      caption: "Unforgettable dark aesthetics, monograms, and cohesive visual universes.",
      image: img("/images/gallery/gallery-5.jpg"), // REPLACE WITH YOUR IMAGE
    },
    {
      id: "work-portfolios",
      kicker: "Portfolios",
      title: "Personal Showcase Experiences",
      caption: "Award-caliber digital homes built to turn first impressions into lasting presence.",
      image: img("/images/gallery/gallery-19.jpg"), // REPLACE WITH YOUR IMAGE
    },
  ],

  gallery: [
    { id: "g-1", title: "Dark Crown", category: "Portrait", image: img("/images/gallery/gallery-1.jpg") }, // REPLACE WITH YOUR IMAGE
    { id: "g-2", title: "Red Rose", category: "Mood", image: img("/images/gallery/gallery-2.jpg") }, // REPLACE WITH YOUR IMAGE
    { id: "g-3", title: "Lightning", category: "Energy", image: img("/images/gallery/gallery-3.jpg") }, // REPLACE WITH YOUR IMAGE
    { id: "g-4", title: "Black Hole", category: "Cosmos", image: img("/images/gallery/gallery-4.jpg") }, // REPLACE WITH YOUR IMAGE
    { id: "g-5", title: "Dark King", category: "Royal", image: img("/images/gallery/gallery-5.jpg") }, // REPLACE WITH YOUR IMAGE
    { id: "g-6", title: "Two Faces", category: "Contrast", image: img("/images/gallery/gallery-6.jpg") }, // REPLACE WITH YOUR IMAGE
    { id: "g-7", title: "Dark Eye", category: "Gaze", image: img("/images/gallery/gallery-7.jpg") }, // REPLACE WITH YOUR IMAGE
    { id: "g-8", title: "Roman", category: "Sculpture", image: img("/images/gallery/gallery-8.jpg") }, // REPLACE WITH YOUR IMAGE
    { id: "g-9", title: "Red Demon", category: "Crimson", image: img("/images/gallery/gallery-9.jpg") }, // REPLACE WITH YOUR IMAGE
    { id: "g-10", title: "Silent Power", category: "Aura", image: img("/images/gallery/gallery-10.jpg") }, // REPLACE WITH YOUR IMAGE
    { id: "g-11", title: "Assassin", category: "Shadow", image: img("/images/gallery/gallery-11.jpg") }, // REPLACE WITH YOUR IMAGE
    { id: "g-12", title: "Samurai Temple", category: "Blade", image: img("/images/gallery/gallery-12.jpg") }, // REPLACE WITH YOUR IMAGE
    { id: "g-13", title: "Pink Moon", category: "Night", image: img("/images/gallery/gallery-13.jpg") }, // REPLACE WITH YOUR IMAGE
    { id: "g-14", title: "Sharingan Samurai", category: "Crimson", image: img("/images/gallery/gallery-14.jpg") }, // REPLACE WITH YOUR IMAGE
    { id: "g-15", title: "Red Moon", category: "Eclipse", image: img("/images/gallery/gallery-15.jpg") }, // REPLACE WITH YOUR IMAGE
    { id: "g-16", title: "John Wick", category: "Noir", image: img("/images/gallery/gallery-16.jpg") }, // REPLACE WITH YOUR IMAGE
    { id: "g-17", title: "Armored Samurai", category: "Steel", image: img("/images/gallery/gallery-17.jpg") }, // REPLACE WITH YOUR IMAGE
    { id: "g-18", title: "Blue Field", category: "Horizon", image: img("/images/gallery/gallery-18.jpg") }, // REPLACE WITH YOUR IMAGE
    { id: "g-19", title: "Purple Forest", category: "Mystic", image: img("/images/gallery/gallery-19.jpg") }, // REPLACE WITH YOUR IMAGE
    { id: "g-20", title: "Joker", category: "Chaos", image: img("/images/gallery/gallery-20.jpg") }, // REPLACE WITH YOUR IMAGE
  ],

  characters: [
    {
      id: "c-1",
      number: 1,
      slug: "axo",
      name: "THE-AXO",
      title: "The Leader of All",
      line: "Main jarr hoon, sab mujh se nikle hain.",
      story:
        "Standing at the origin of the bloodline, THE-AXO commands the silence before every storm. Every shadow, blade, and flame across the eighteen carries a fragment of his root.",
      image: img("/images/characters/axo.jpg"), // REPLACE WITH YOUR IMAGE
      logoUrl: "", // REPLACE WITH YOUR IMAGE (optional override)
      accent: "#F5C542",
      isLeader: true,
    },
    {
      id: "c-2",
      number: 2,
      slug: "venom",
      name: "THE VENOM",
      title: "The Living Darkness",
      line: "Andhera mera ghar hai.",
      story:
        "Forged where light refuses to travel, THE VENOM moves like liquid obsidian through the void. What others fear in the night is simply the air he breathes.",
      image: img("/images/characters/venom.jpg"), // REPLACE WITH YOUR IMAGE
      logoUrl: "", // REPLACE WITH YOUR IMAGE
      accent: "#E50914",
    },
    {
      id: "c-3",
      number: 3,
      slug: "knight",
      name: "THE KNIGHT",
      title: "The Golden Guardian",
      line: "Kasam tooti to main toota.",
      story:
        "Clad in battered gold and unbending honor, THE KNIGHT stands guard over vows older than kingdoms. He does not bend for crowns, storms, or time itself.",
      image: img("/images/characters/knight.jpg"), // REPLACE WITH YOUR IMAGE
      logoUrl: "", // REPLACE WITH YOUR IMAGE
      accent: "#EAB308",
    },
    {
      id: "c-4",
      number: 4,
      slug: "dragon",
      name: "THE DRAGON",
      title: "The Fire of the Ring",
      line: "Aag mera khoon hai.",
      story:
        "When the ring calls for ruin, THE DRAGON answers in roaring embers and iron fury. Ashes mark every arena he has stepped into and conquered.",
      image: img("/images/characters/dragon.jpg"), // REPLACE WITH YOUR IMAGE
      logoUrl: "", // REPLACE WITH YOUR IMAGE
      accent: "#F97316",
    },
    {
      id: "c-5",
      number: 5,
      slug: "raven",
      name: "THE RAVEN",
      title: "The Messenger of Death",
      line: "Maut ka paigham main laata hoon.",
      story:
        "High above silent rooftops, THE RAVEN circles only once before delivering his final omen. His wings cast the last shadow a rival ever sees.",
      image: img("/images/characters/raven.jpg"), // REPLACE WITH YOUR IMAGE
      logoUrl: "", // REPLACE WITH YOUR IMAGE
      accent: "#A855F7",
    },
    {
      id: "c-6",
      number: 6,
      slug: "samurai",
      name: "THE SAMURAI",
      title: "The Silent Blade",
      line: "Ek waar, khamoshi ke saath.",
      story:
        "Disciplined to a single heartbeat, THE SAMURAI speaks only when steel leaves its sheath. One clean draw ends battles before noise can begin.",
      image: img("/images/characters/samurai.jpg"), // REPLACE WITH YOUR IMAGE
      logoUrl: "", // REPLACE WITH YOUR IMAGE
      accent: "#E50914",
    },
    {
      id: "c-7",
      number: 7,
      slug: "pirate",
      name: "THE PIRATE",
      title: "The Skull of the Sea",
      line: "Samundar mera hai.",
      story:
        "Born from blackened tides and lawless horizons, THE PIRATE claims every storm as his flag. No fleet dares cross waters marked with his crest.",
      image: img("/images/characters/pirate.jpg"), // REPLACE WITH YOUR IMAGE
      logoUrl: "", // REPLACE WITH YOUR IMAGE
      accent: "#38BDF8",
    },
    {
      id: "c-8",
      number: 8,
      slug: "ghost",
      name: "THE GHOST",
      title: "The Skull in the Dark",
      line: "Main mar chuka hoon. Lekin main kabhi nahi gaya.",
      story:
        "A rumor that refuses to stay buried, THE GHOST haunts the corridors between memory and midnight. You only realize he is watching when the room turns cold.",
      image: img("/images/characters/ghost.jpg"), // REPLACE WITH YOUR IMAGE
      logoUrl: "", // REPLACE WITH YOUR IMAGE
      accent: "#94A3B8",
    },
    {
      id: "c-9",
      number: 9,
      slug: "eye",
      name: "THE EYE",
      title: "The All-Seeing Sharingan",
      line: "Jo kuch chhupa hai, woh mujhse chhupa nahi. Meri aankh kabhi band nahi hoti.",
      story:
        "Crimson rings spin quietly behind THE EYE, reading every hidden intent before a single step is taken. Secrets dissolve the moment his gaze locks in.",
      image: img("/images/characters/eye.jpg"), // REPLACE WITH YOUR IMAGE
      logoUrl: "", // REPLACE WITH YOUR IMAGE
      accent: "#EF4444",
    },
    {
      id: "c-10",
      number: 10,
      slug: "demon",
      name: "THE DEMON",
      title: "The Purple Wolf of Hell",
      line: "Main bhediya nahi hoon. Main woh hoon jisse bhediye darte hain.",
      story:
        "Lit by violet hellfire, THE DEMON walks where even predators hide their tracks. The pack stays silent when his howl echoes through the dark.",
      image: img("/images/characters/demon.jpg"), // REPLACE WITH YOUR IMAGE
      logoUrl: "", // REPLACE WITH YOUR IMAGE
      accent: "#9333EA",
    },
    {
      id: "c-11",
      number: 11,
      slug: "inferno",
      name: "THE INFERNO",
      title: "The Fire Demon",
      line: "Main aag se nahi darta. Main khud aag hoon.",
      story:
        "Unstoppable as a burning skyline, THE INFERNO turns every obstacle into molten light. He does not survive the blaze — he commands it.",
      image: img("/images/characters/inferno.jpg"), // REPLACE WITH YOUR IMAGE
      logoUrl: "", // REPLACE WITH YOUR IMAGE
      accent: "#FB923C",
    },
    {
      id: "c-12",
      number: 12,
      slug: "alpha",
      name: "THE ALPHA",
      title: "The Lone White Wolf",
      line: "Main akela chalta hoon, kyunki koi mere saath chal hi nahi sakta.",
      story:
        "Frost clings to the coat of THE ALPHA, a solitary hunter forged in silent winter peaks. No pack is fast enough to hold his stride.",
      image: img("/images/characters/alpha.jpg"), // REPLACE WITH YOUR IMAGE
      logoUrl: "", // REPLACE WITH YOUR IMAGE
      accent: "#E2E8F0",
    },
    {
      id: "c-13",
      number: 13,
      slug: "skull",
      name: "THE SKULL",
      title: "The White Mask of Death",
      line: "Jo pehle se khopdi hai, use maara nahi ja sakta.",
      story:
        "Behind ivory bone and dead calm eyes, THE SKULL carries zero hesitation. Fear only works on the living — and he left that behind long ago.",
      image: img("/images/characters/skull.jpg"), // REPLACE WITH YOUR IMAGE
      logoUrl: "", // REPLACE WITH YOUR IMAGE
      accent: "#CBD5E1",
    },
    {
      id: "c-14",
      number: 14,
      slug: "bunny",
      name: "THE BUNNY",
      title: "The Dark Rabbit",
      line: "Main chhota hoon. Yahi mera hathiyaar hai.",
      story:
        "Underestimated by every rival in the room, THE BUNNY strikes before anyone even checks their blind spot. Quiet, swift, and razor-sharp in the shadows.",
      image: img("/images/characters/bunny.jpg"), // REPLACE WITH YOUR IMAGE
      logoUrl: "", // REPLACE WITH YOUR IMAGE
      accent: "#EC4899",
    },
    {
      id: "c-15",
      number: 15,
      slug: "serpent",
      name: "THE SERPENT",
      title: "The Black Dragon of Shadows",
      line: "Tum mujhe aata hua nahi dekhoge. Tum sirf mujhe mehsoos karoge.",
      story:
        "Coiled in total stillness, THE SERPENT moves unseen across rooftops and obsidian alleys. By the time the air shifts, the strike is already complete.",
      image: img("/images/characters/serpent.jpg"), // REPLACE WITH YOUR IMAGE
      logoUrl: "", // REPLACE WITH YOUR IMAGE
      accent: "#10B981",
    },
    {
      id: "c-16",
      number: 16,
      slug: "boss",
      name: "THE BOSS",
      title: "The Gentleman of the Mafia",
      line: "Main dhamki nahi deta. Main peshkash karta hoon, jo mana nahi hoti.",
      story:
        "Tailored sharp and speaking softly, THE BOSS settles empires with a calm nod and a single cup of espresso. Power never needs to raise its voice.",
      image: img("/images/characters/boss.jpg"), // REPLACE WITH YOUR IMAGE
      logoUrl: "", // REPLACE WITH YOUR IMAGE
      accent: "#DC2626",
    },
    {
      id: "c-17",
      number: 17,
      slug: "reaper",
      name: "THE REAPER",
      title: "The Red Hood",
      line: "Main tumhe takleef dene nahi aaya. Main tumhe lene aaya hoon.",
      story:
        "Draped in deep crimson under midnight rain, THE REAPER arrives only when a chapter reaches its final line. Calm, inevitable, and quietly final.",
      image: img("/images/characters/reaper.jpg"), // REPLACE WITH YOUR IMAGE
      logoUrl: "", // REPLACE WITH YOUR IMAGE
      accent: "#E50914",
    },
    {
      id: "c-18",
      number: 18,
      slug: "warrior",
      name: "THE WARRIOR",
      title: "The Red Spartan",
      line: "Main jung mein paida hua hoon. Main jung mein marunga. Is ke siwa kuch nahi.",
      story:
        "Raised beneath scarlet shields and relentless steel, THE WARRIOR knows no retreat and asks for no mercy. Battle is not what he does — it is who he is.",
      image: img("/images/characters/warrior.jpg"), // REPLACE WITH YOUR IMAGE
      logoUrl: "", // REPLACE WITH YOUR IMAGE
      accent: "#B91C1C",
    },
  ],

  links: [
    {
      id: "l-1",
      title: "WhatsApp",
      subtitle: "Chat with me",
      url: "https://wa.me/923288943410",
      icon: "MessageCircle",
    },
    {
      id: "l-2",
      title: "CH AZHAN JUTT Links",
      subtitle: "Group link sharing site",
      url: "https://ch-azhan-jutt-links-v1.vercel.app/",
      icon: "Link2",
    },
    {
      id: "l-3",
      title: "THE-AXO Wiki",
      subtitle: "Fandom wiki",
      url: "https://the-axo.fandom.com",
      icon: "BookOpen",
    },
    {
      id: "l-4",
      title: "Email",
      subtitle: "blackvenomsteel@gmail.com",
      url: "mailto:blackvenomsteel@gmail.com",
      icon: "Mail",
    },
  ],

  skills: [
    {
      id: "s-1",
      name: "Web Development",
      description: "Fast Next.js, TypeScript, and modern full-stack builds.",
      icon: "Code2",
    },
    {
      id: "s-2",
      name: "Android Apps",
      description: "Clean mobile experiences engineered for daily reliability.",
      icon: "Smartphone",
    },
    {
      id: "s-3",
      name: "UI Design",
      description: "Dark glass interfaces, motion polish, and sharp hierarchy.",
      icon: "Layers",
    },
    {
      id: "s-4",
      name: "Video Editing",
      description: "Cinematic pacing, color grading, and rhythmic visual cuts.",
      icon: "Film",
    },
    {
      id: "s-5",
      name: "Branding",
      description: "Identity systems, emblems, and cohesive visual direction.",
      icon: "Palette",
    },
    {
      id: "s-6",
      name: "Story Writing",
      description: "Original lore, world-building, and 18 character story books.",
      icon: "Feather",
    },
  ],
};
