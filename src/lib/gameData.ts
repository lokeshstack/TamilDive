export type PromptCategory = "geography" | "temple" | "food" | "coast";

export type SceneName = "home" | PromptCategory | "results";

export type TierId = "plankton" | "schooler" | "rare" | "deepcut" | "million";

export type AnswerStatus = "valid" | "misspelled" | "invalid" | "empty" | "unavailable";

export type InvalidKind = "gibberish" | "placeholder" | "off_topic";

export interface PromptItem {
  id: string;
  category: PromptCategory;
  categoryLabel: string;
  text: string;
  tamil: string;
  shortLabel: string;
  placeholder: string;
}

export interface RarityTier {
  id: TierId;
  name: string;
  points: number;
  emoji: string;
  subtitle: string;
  cssAccent: string;
  sparkle: string;
}

export interface SubmitAnswerResponse {
  status: AnswerStatus;
  tierId: TierId;
  points: number;
  isEmpty: boolean;
  canonicalAnswer?: string;
  suggestedAnswer?: string;
  suggestions?: string[];
  reason?: string;
  invalidKind?: InvalidKind;
  funFact: string;
  source?: "gemini" | "cache" | "prefilter" | "fallback";
}

export interface AnswerEntry {
  prompt: PromptItem;
  text: string;
  status: AnswerStatus;
  invalidKind?: InvalidKind;
  canonicalAnswer?: string;
  suggestions?: string[];
  reason?: string;
  tier: RarityTier;
  points: number;
  funFact: string;
  isEmpty: boolean;
  source?: "gemini" | "cache" | "prefilter" | "fallback";
}

export const PROMPTS_PER_ROUND = 7;

export const DEFAULT_ANSWER_PLACEHOLDER =
  "Type your answer in English, தமிழ் or Tanglish…";

export interface ScoreRank {
  min: number;
  max: number;
  label: string;
  tamilName: string;
}

export const SCORE_RANKS: ScoreRank[] = [
  { min: 0, max: 119, label: "0–119", tamilName: "பயணி" },
  { min: 120, max: 239, label: "120–239", tamilName: "வழிகாட்டி" },
  { min: 240, max: 359, label: "240–359", tamilName: "சிற்பி" },
  { min: 360, max: 479, label: "360–479", tamilName: "ஓலைச்சுவடி காவலர்" },
  { min: 480, max: 599, label: "480–599", tamilName: "சங்கப் புலவர்" },
  { min: 600, max: 700, label: "600–700", tamilName: "பேரரசன்" }
];

export function getRankForScore(score: number): ScoreRank {
  const clamped = Math.max(0, Math.min(700, Math.round(score)));
  return (
    SCORE_RANKS.find((r) => clamped >= r.min && clamped <= r.max) ?? SCORE_RANKS[0]
  );
}

/**
 * Full pool of 30 prompts loaded from questions.md.
 * Each round picks 7 random prompts without repeats or fixed ordering.
 */
export const PROMPT_POOL: PromptItem[] = [
  {
    id: "tn-district",
    category: "geography",
    categoryLabel: "Geography",
    text: "Name a district of Tamil Nadu",
    tamil: "தமிழ்நாட்டின் ஒரு மாவட்டத்தைக் கூறுக",
    shortLabel: "District of TN",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tn-river",
    category: "geography",
    categoryLabel: "Geography",
    text: "Name a river that flows through Tamil Nadu",
    tamil: "தமிழ்நாட்டில் பாயும் ஒரு ஆறு",
    shortLabel: "River in TN",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tn-hill-range",
    category: "geography",
    categoryLabel: "Geography",
    text: "Name a hill or mountain range in Tamil Nadu",
    tamil: "தமிழ்நாட்டின் மலை அல்லது மலைத்தொடர்",
    shortLabel: "Hill / mountain range",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tn-dam-reservoir",
    category: "geography",
    categoryLabel: "Geography",
    text: "Name a dam or reservoir in Tamil Nadu",
    tamil: "தமிழ்நாட்டின் அணை அல்லது நீர்த்தேக்கம்",
    shortLabel: "Dam / reservoir",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tn-coastal-town",
    category: "coast",
    categoryLabel: "Coast",
    text: "Name a town on the Tamil Nadu coast",
    tamil: "தமிழ்நாட்டின் கடற்கரை ஊர் ஒன்று",
    shortLabel: "Coastal town",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "chola-temple",
    category: "temple",
    categoryLabel: "Temple",
    text: "Name a Chola-era temple",
    tamil: "சோழர் காலக் கோயில் ஒன்றைக் கூறுக",
    shortLabel: "Chola-era temple",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "madurai-temple",
    category: "temple",
    categoryLabel: "Temple",
    text: "Name a famous temple in Madurai or its surrounding district",
    tamil: "மதுரை மற்றும் சுற்றுவட்டாரக் கோயில் ஒன்று",
    shortLabel: "Madurai-area temple",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "pallava-monument",
    category: "temple",
    categoryLabel: "Temple",
    text: "Name a Pallava monument or site",
    tamil: "பல்லவர் கால நினைவுச்சின்னம் அல்லது இடம்",
    shortLabel: "Pallava monument",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tn-fort-palace",
    category: "temple",
    categoryLabel: "Heritage",
    text: "Name a fort or palace in Tamil Nadu",
    tamil: "தமிழ்நாட்டின் கோட்டை அல்லது அரண்மனை",
    shortLabel: "Fort / palace",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-dynasty-ruler",
    category: "temple",
    categoryLabel: "History",
    text: "Name a Tamil dynasty or ruler from history",
    tamil: "வரலாற்றுத் தமிழ் வம்சம் அல்லது மன்னர்",
    shortLabel: "Dynasty / ruler",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "chettinad-dish",
    category: "food",
    categoryLabel: "Food",
    text: "Name a dish from Chettinad",
    tamil: "செட்டிநாட்டு உணவு ஒன்று",
    shortLabel: "Chettinad dish",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "traditional-tamil-sweet",
    category: "food",
    categoryLabel: "Food",
    text: "Name a traditional Tamil sweet",
    tamil: "பாரம்பரிய தமிழ் இனிப்பு ஒன்று",
    shortLabel: "Tamil sweet",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "south-indian-breakfast",
    category: "food",
    categoryLabel: "Food",
    text: "Name a South Indian breakfast item",
    tamil: "தென்னிந்திய காலை உணவு ஒன்று",
    shortLabel: "Breakfast item",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "city-famous-food",
    category: "food",
    categoryLabel: "Food",
    text: "Name a famous food from a specific Tamil Nadu town or city",
    tamil: "தமிழக ஊரின் சிறப்பு உணவு ஒன்று",
    shortLabel: "Town-special food",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-cooking-ingredient",
    category: "food",
    categoryLabel: "Food",
    text: "Name an ingredient used in traditional Tamil cooking",
    tamil: "தமிழ் சமையலில் பயன்படும் மூலப்பொருள்",
    shortLabel: "Cooking ingredient",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-film-director",
    category: "coast",
    categoryLabel: "Cinema",
    text: "Name a Tamil film director",
    tamil: "தமிழ் திரைப்பட இயக்குநர் ஒருவர்",
    shortLabel: "Tamil director",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-film-actor",
    category: "coast",
    categoryLabel: "Cinema",
    text: "Name a Tamil film actor or actress",
    tamil: "தமிழ் திரைப்பட நடிகர் அல்லது நடிகை",
    shortLabel: "Actor / actress",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-composer-singer",
    category: "coast",
    categoryLabel: "Music",
    text: "Name a Tamil music composer or singer",
    tamil: "தமிழ் இசையமைப்பாளர் அல்லது பாடகர்",
    shortLabel: "Composer / singer",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "classic-tamil-film",
    category: "coast",
    categoryLabel: "Cinema",
    text: "Name a classic Tamil film released before 1990",
    tamil: "1990-க்கு முன் வெளியான தமிழ் திரைப்படம்",
    shortLabel: "Pre-1990 film",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-lyricist-poet",
    category: "temple",
    categoryLabel: "Poetry",
    text: "Name a Tamil film song's lyricist or poet",
    tamil: "தமிழ் பாடலாசிரியர் அல்லது கவிஞர்",
    shortLabel: "Lyricist / poet",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-festival",
    category: "temple",
    categoryLabel: "Culture",
    text: "Name a Tamil festival",
    tamil: "தமிழர் திருவிழா ஒன்றைக் கூறுக",
    shortLabel: "Tamil festival",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-folk-art",
    category: "temple",
    categoryLabel: "Culture",
    text: "Name a folk art or dance form of Tamil Nadu",
    tamil: "தமிழ்நாட்டின் நாட்டுப்புறக் கலை அல்லது நடனம்",
    shortLabel: "Folk art / dance",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-musical-instrument",
    category: "temple",
    categoryLabel: "Music",
    text: "Name a traditional Tamil musical instrument",
    tamil: "பாரம்பரிய தமிழ் இசைக்கருவி ஒன்று",
    shortLabel: "Tamil instrument",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "classical-tamil-literature",
    category: "temple",
    categoryLabel: "Literature",
    text: "Name a classical Tamil literary work or poet",
    tamil: "சங்க / செம்மொழி தமிழ் இலக்கியம் அல்லது புலவர்",
    shortLabel: "Classical work / poet",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "traditional-tamil-game",
    category: "geography",
    categoryLabel: "Culture",
    text: "Name a traditional Tamil game or sport",
    tamil: "பாரம்பரிய தமிழ் விளையாட்டு ஒன்று",
    shortLabel: "Tamil game / sport",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "beach-or-hill-station",
    category: "coast",
    categoryLabel: "Travel",
    text: "Name a beach or hill station in Tamil Nadu",
    tamil: "தமிழ்நாட்டின் கடற்கரை அல்லது மலைவாசஸ்தலம்",
    shortLabel: "Beach / hill station",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "wildlife-sanctuary",
    category: "geography",
    categoryLabel: "Nature",
    text: "Name a wildlife sanctuary or national park in Tamil Nadu",
    tamil: "தமிழ்நாட்டின் வனவிலங்கு சரணாலயம் / பூங்கா",
    shortLabel: "Wildlife sanctuary",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "craft-industry-town",
    category: "geography",
    categoryLabel: "Craft",
    text: "Name a Tamil Nadu town known for a specific craft or industry",
    tamil: "கைவினை அல்லது தொழிலுக்கு புகழ்பெற்ற ஊர்",
    shortLabel: "Craft / industry town",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tn-waterfall",
    category: "geography",
    categoryLabel: "Nature",
    text: "Name a waterfall in Tamil Nadu",
    tamil: "தமிழ்நாட்டின் நீர்வீழ்ச்சி ஒன்று",
    shortLabel: "Waterfall in TN",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tn-university-college",
    category: "coast",
    categoryLabel: "Education",
    text: "Name a famous Tamil Nadu university or college",
    tamil: "தமிழ்நாட்டின் புகழ்பெற்ற பல்கலைக்கழகம் / கல்லூரி",
    shortLabel: "University / college",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-film-last-5-years",
    category: "coast",
    categoryLabel: "Cinema",
    text: "Name a Tamil film released in the last 5 years",
    tamil: "கடந்த 5 ஆண்டுகளில் வெளியான தமிழ் திரைப்படம்",
    shortLabel: "Recent Tamil film",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-rewatchable-movie",
    category: "food",
    categoryLabel: "Cinema",
    text: "Name a Tamil movie you can rewatch endlessly",
    tamil: "எத்தனை முறை பார்த்தாலும் சலிக்காத தமிழ் படம்",
    shortLabel: "Rewatchable film",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-sequel-franchise",
    category: "coast",
    categoryLabel: "Cinema",
    text: "Name a Tamil film that was a sequel or part of a franchise",
    tamil: "தொடர் பாகம் அல்லது ஃபிரான்சைஸ் தமிழ் படம்",
    shortLabel: "Sequel / franchise",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-college-school-film",
    category: "geography",
    categoryLabel: "Cinema",
    text: "Name a Tamil film set in a college or school",
    tamil: "கல்லூரி அல்லது பள்ளியை மையப்படுத்திய தமிழ் படம்",
    shortLabel: "Campus Tamil film",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-single-city-film",
    category: "geography",
    categoryLabel: "Cinema",
    text: "Name a Tamil film that is mostly shot in a single city or town",
    tamil: "பெரும்பாலும் ஒரே நகரத்தில் எடுக்கப்பட்ட தமிழ் படம்",
    shortLabel: "Single-city film",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-horror-thriller",
    category: "temple",
    categoryLabel: "Cinema",
    text: "Name a Tamil horror or thriller film",
    tamil: "தமிழ் திகில் அல்லது திரில்லர் திரைப்படம்",
    shortLabel: "Horror / thriller",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-hero",
    category: "coast",
    categoryLabel: "Cinema",
    text: "Name a Tamil hero",
    tamil: "தமிழ் சினிமா கதாநாயகன் ஒருவர்",
    shortLabel: "Tamil hero",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-actress",
    category: "coast",
    categoryLabel: "Cinema",
    text: "Name a Tamil actress",
    tamil: "தமிழ் சினிமா கதாநாயகி ஒருவர்",
    shortLabel: "Tamil actress",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-comedian",
    category: "food",
    categoryLabel: "Comedy",
    text: "Name a Tamil comedian or comedy actor",
    tamil: "தமிழ் நகைச்சுவை நடிகர் ஒருவர்",
    shortLabel: "Tamil comedian",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-actor-director-producer",
    category: "temple",
    categoryLabel: "Cinema",
    text: "Name a Tamil actor who is also a director or producer",
    tamil: "இயக்குநர் / தயாரிப்பாளராகவும் இருக்கும் தமிழ் நடிகர்",
    shortLabel: "Actor-director / producer",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-villain-actor",
    category: "temple",
    categoryLabel: "Cinema",
    text: "Name a villain or antagonist actor in Tamil films",
    tamil: "தமிழ் சினிமா வில்லன் நடிகர் ஒருவர்",
    shortLabel: "Tamil villain",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-child-actor",
    category: "food",
    categoryLabel: "Cinema",
    text: "Name a child actor or young star from a Tamil film",
    tamil: "தமிழ் திரைப்படக் குழந்தை நட்சத்திரம் ஒருவர்",
    shortLabel: "Child actor",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-viral-reels-song",
    category: "coast",
    categoryLabel: "Music",
    text: "Name a Tamil song that goes viral on Instagram reels",
    tamil: "இன்ஸ்டாகிராம் ரீல்ஸில் வைரலான தமிழ் பாடல்",
    shortLabel: "Viral reels song",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-music-composer",
    category: "coast",
    categoryLabel: "Music",
    text: "Name a Tamil music composer",
    tamil: "தமிழ் இசையமைப்பாளர் ஒருவர்",
    shortLabel: "Music composer",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-singer",
    category: "coast",
    categoryLabel: "Music",
    text: "Name a Tamil singer, male or female",
    tamil: "தமிழ் பாடகர் அல்லது பாடகி ஒருவர்",
    shortLabel: "Tamil singer",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-road-trip-song",
    category: "geography",
    categoryLabel: "Music",
    text: "Name a Tamil film song you'd play on a road trip",
    tamil: "பயணத்தின்போது கேட்கப் பிடித்த தமிழ் பாடல்",
    shortLabel: "Road trip song",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-rapper-indie",
    category: "coast",
    categoryLabel: "Music",
    text: "Name a Tamil rapper or independent artist",
    tamil: "தமிழ் ராப் அல்லது சுயாதீன இசைக்கலைஞர்",
    shortLabel: "Rapper / indie artist",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-love-kadhal-song",
    category: "temple",
    categoryLabel: "Music",
    text: "Name a Tamil song that has \"love\" or \"kadhal\" vibes in its title",
    tamil: "\"காதல்\" அல்லது \"love\" இடம்பெறும் தமிழ் பாடல்",
    shortLabel: "Kadhal / love song",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-cinematographer-editor",
    category: "coast",
    categoryLabel: "Cinema",
    text: "Name a cinematographer or editor who works in Tamil cinema",
    tamil: "தமிழ் சினிமா ஒளிப்பதிவாளர் அல்லது படத்தொகுப்பாளர்",
    shortLabel: "DOP / editor",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-production-house",
    category: "temple",
    categoryLabel: "Cinema",
    text: "Name a Tamil film production house",
    tamil: "தமிழ் திரைப்படத் தயாரிப்பு நிறுவனம்",
    shortLabel: "Production house",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-debut-hit-director",
    category: "coast",
    categoryLabel: "Cinema",
    text: "Name a debut director who made a big hit",
    tamil: "முதல் படத்திலேயே பெரும் வெற்றி பெற்ற இயக்குநர்",
    shortLabel: "Debut hit director",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-meme-dialogue",
    category: "food",
    categoryLabel: "Pop Culture",
    text: "Name a Tamil movie dialogue that became a meme",
    tamil: "மீமாக மாறிய பிரபல தமிழ் பட வசனம்",
    shortLabel: "Meme dialogue",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-iconic-character",
    category: "temple",
    categoryLabel: "Cinema",
    text: "Name a Tamil film character everyone knows",
    tamil: "அனைவரும் அறிந்த தமிழ் திரைப்படக் கதாபாத்திரம்",
    shortLabel: "Iconic character",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-comedy-meme-scene",
    category: "food",
    categoryLabel: "Comedy",
    text: "Name a Tamil comedy scene or sequence that is still a meme",
    tamil: "இன்றும் மீமாக வலம் வரும் நகைச்சுவைக் காட்சி",
    shortLabel: "Meme comedy scene",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-cult-online-film",
    category: "geography",
    categoryLabel: "Cinema",
    text: "Name a Tamil film that has a cult following online",
    tamil: "இணையத்தில் கல்ட் ரசிகர்களைப் பெற்ற தமிழ் படம்",
    shortLabel: "Cult Tamil film",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-iconic-poster-look",
    category: "temple",
    categoryLabel: "Cinema",
    text: "Name a Tamil movie poster or look that became iconic",
    tamil: "பிரபலமான தமிழ் பட போஸ்டர் அல்லது தோற்றம்",
    shortLabel: "Iconic poster / look",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-ott-web-series",
    category: "coast",
    categoryLabel: "OTT",
    text: "Name a Tamil web series on OTT",
    tamil: "ஓடிடியில் வெளியான தமிழ் வெப் சீரிஸ்",
    shortLabel: "Tamil web series",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-youtube-creator",
    category: "food",
    categoryLabel: "Creator",
    text: "Name a Tamil YouTube channel or creator",
    tamil: "தமிழ் யூடியூப் சேனல் அல்லது படைப்பாளி",
    shortLabel: "YouTube creator",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  },
  {
    id: "tamil-reality-game-show",
    category: "food",
    categoryLabel: "TV",
    text: "Name a Tamil reality show or game show",
    tamil: "தமிழ் ரியாலிட்டி ஷோ அல்லது விளையாட்டு நிகழ்ச்சி",
    shortLabel: "Reality / game show",
    placeholder: DEFAULT_ANSWER_PLACEHOLDER
  }
];

/** Backward-compatible alias */
export const DAILY_PROMPTS = PROMPT_POOL;

export const PROMPT_BY_ID: Record<string, PromptItem> = PROMPT_POOL.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<string, PromptItem>
);

/**
 * Pick `count` unique prompts in random order using Fisher-Yates shuffle.
 */
export function pickRandomPrompts(
  count: number = PROMPTS_PER_ROUND,
  excludeIds: Set<string> = new Set()
): PromptItem[] {
  const preferred = PROMPT_POOL.filter((p) => !excludeIds.has(p.id));
  const source = preferred.length >= count ? preferred : PROMPT_POOL;
  const copy = source.slice();

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy.slice(0, Math.min(count, copy.length));
}

export const TIER_LIST: RarityTier[] = [
  {
    id: "plankton",
    name: "பயணி",
    points: 10,
    emoji: "🥥",
    subtitle: "Common pick — a traveler's first stop.",
    cssAccent: "var(--tier-plankton)",
    sparkle: "#d49d72"
  },
  {
    id: "schooler",
    name: "வழிகாட்டி",
    points: 30,
    emoji: "🍃",
    subtitle: "Popular favourite across Tamil Nadu.",
    cssAccent: "var(--tier-schooler)",
    sparkle: "#63cc84"
  },
  {
    id: "rare",
    name: "சிற்பி",
    points: 60,
    emoji: "🌼",
    subtitle: "Thoughtfully crafted, lesser-known pick!",
    cssAccent: "var(--tier-rare)",
    sparkle: "#79dbe0"
  },
  {
    id: "deepcut",
    name: "சங்கப் புலவர்",
    points: 85,
    emoji: "🪶",
    subtitle: "Poet-level heritage knowledge!",
    cssAccent: "var(--tier-deepcut)",
    sparkle: "#63b7f5"
  },
  {
    id: "million",
    name: "பேரரசன்",
    points: 100,
    emoji: "🛕",
    subtitle: "Royal rarity — a golden gopuram gem.",
    cssAccent: "var(--tier-million)",
    sparkle: "#f7c948"
  }
];

export const TIERS_BY_ID: Record<TierId, RarityTier> = TIER_LIST.reduce(
  (acc, tier) => {
    acc[tier.id] = tier;
    return acc;
  },
  {} as Record<TierId, RarityTier>
);

export const FUN_FACT_PLACEHOLDERS: Record<PromptCategory, string[]> = {
  geography: [
    "Tamil Nadu spans from misty Nilgiri shola forests to palm-lined plains and fertile deltas.",
    "Tamil Nadu has 38 districts, each with its own dialect flourish, craft, and culinary gem.",
    "Many Western Ghats hills in Tamil Nadu are home to the rare Kurinji blossom."
  ],
  temple: [
    "Chola stone sculptors interlocked granite blocks seamlessly without mortar.",
    "Classical Tamil literature, temple guilds, and bronze arts flourished side by side for centuries.",
    "Dravidian gopurams served as both spiritual landmarks and storied granite canvases."
  ],
  food: [
    "Traditional banana-leaf feasts follow an order from sweet to spicy to cooling curd.",
    "Fermented staples like idli, dosai, and koozh thrive naturally in South India’s warm climate.",
    "From Chettinad to Kongunadu, every Tamil region carries its own roasted spice signature."
  ],
  coast: [
    "Tamil Nadu’s coastline stretches over 1,000 km along the Bay of Bengal and Indian Ocean.",
    "Historic Coromandel ports connected Tamil traders, poets, and sailors across Asia for millennia.",
    "Tamil cinema, music, and historic universities have shaped modern South Asian culture for generations."
  ]
};
