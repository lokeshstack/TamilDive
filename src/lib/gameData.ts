export type PromptCategory = "geography" | "temple" | "food" | "coast";

export type SceneName = "home" | PromptCategory | "results";

export type TierId = "plankton" | "schooler" | "rare" | "deepcut" | "million";

export type AnswerStatus = "valid" | "misspelled" | "invalid" | "empty";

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
  funFact: string;
  source?: "gemini" | "cache" | "fallback";
}

export interface AnswerEntry {
  prompt: PromptItem;
  text: string;
  status: AnswerStatus;
  canonicalAnswer?: string;
  suggestions?: string[];
  reason?: string;
  tier: RarityTier;
  points: number;
  funFact: string;
  isEmpty: boolean;
  source?: "gemini" | "cache" | "fallback";
}

export const PROMPTS_PER_ROUND = 7;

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
    placeholder: "e.g., Madurai, Ariyalur, தஞ்சாவூர்…"
  },
  {
    id: "tn-river",
    category: "geography",
    categoryLabel: "Geography",
    text: "Name a river that flows through Tamil Nadu",
    tamil: "தமிழ்நாட்டில் பாயும் ஒரு ஆறு",
    shortLabel: "River in TN",
    placeholder: "e.g., Kaveri, Thamirabarani, வைகை…"
  },
  {
    id: "tn-hill-range",
    category: "geography",
    categoryLabel: "Geography",
    text: "Name a hill or mountain range in Tamil Nadu",
    tamil: "தமிழ்நாட்டின் மலை அல்லது மலைத்தொடர்",
    shortLabel: "Hill / mountain range",
    placeholder: "e.g., Kolli Hills, Yercaud, நீலகிரி…"
  },
  {
    id: "tn-dam-reservoir",
    category: "geography",
    categoryLabel: "Geography",
    text: "Name a dam or reservoir in Tamil Nadu",
    tamil: "தமிழ்நாட்டின் அணை அல்லது நீர்த்தேக்கம்",
    shortLabel: "Dam / reservoir",
    placeholder: "e.g., Mettur, Kallanai, பவானிசாகர்…"
  },
  {
    id: "tn-coastal-town",
    category: "coast",
    categoryLabel: "Coast",
    text: "Name a town on the Tamil Nadu coast",
    tamil: "தமிழ்நாட்டின் கடற்கரை ஊர் ஒன்று",
    shortLabel: "Coastal town",
    placeholder: "e.g., Tharangambadi, Tuticorin…"
  },
  {
    id: "chola-temple",
    category: "temple",
    categoryLabel: "Temple",
    text: "Name a Chola-era temple",
    tamil: "சோழர் காலக் கோயில் ஒன்றைக் கூறுக",
    shortLabel: "Chola-era temple",
    placeholder: "e.g., Brihadeeswarar, Airavatesvara…"
  },
  {
    id: "madurai-temple",
    category: "temple",
    categoryLabel: "Temple",
    text: "Name a famous temple in Madurai or its surrounding district",
    tamil: "மதுரை மற்றும் சுற்றுவட்டாரக் கோயில் ஒன்று",
    shortLabel: "Madurai-area temple",
    placeholder: "e.g., Meenakshi Amman, Alagar Kovil…"
  },
  {
    id: "pallava-monument",
    category: "temple",
    categoryLabel: "Temple",
    text: "Name a Pallava monument or site",
    tamil: "பல்லவர் கால நினைவுச்சின்னம் அல்லது இடம்",
    shortLabel: "Pallava monument",
    placeholder: "e.g., Shore Temple, Pancha Rathas…"
  },
  {
    id: "tn-fort-palace",
    category: "temple",
    categoryLabel: "Heritage",
    text: "Name a fort or palace in Tamil Nadu",
    tamil: "தமிழ்நாட்டின் கோட்டை அல்லது அரண்மனை",
    shortLabel: "Fort / palace",
    placeholder: "e.g., Gingee Fort, Thirumalai Nayakkar…"
  },
  {
    id: "tamil-dynasty-ruler",
    category: "temple",
    categoryLabel: "History",
    text: "Name a Tamil dynasty or ruler from history",
    tamil: "வரலாற்றுத் தமிழ் வம்சம் அல்லது மன்னர்",
    shortLabel: "Dynasty / ruler",
    placeholder: "e.g., Raja Raja Chola, Pandya, சேரன்…"
  },
  {
    id: "chettinad-dish",
    category: "food",
    categoryLabel: "Food",
    text: "Name a dish from Chettinad",
    tamil: "செட்டிநாட்டு உணவு ஒன்று",
    shortLabel: "Chettinad dish",
    placeholder: "e.g., Vellai Paniyaram, Kavuni Arisi…"
  },
  {
    id: "traditional-tamil-sweet",
    category: "food",
    categoryLabel: "Food",
    text: "Name a traditional Tamil sweet",
    tamil: "பாரம்பரிய தமிழ் இனிப்பு ஒன்று",
    shortLabel: "Tamil sweet",
    placeholder: "e.g., Thirunelveli Halwa, Athirasam…"
  },
  {
    id: "south-indian-breakfast",
    category: "food",
    categoryLabel: "Food",
    text: "Name a South Indian breakfast item",
    tamil: "தென்னிந்திய காலை உணவு ஒன்று",
    shortLabel: "Breakfast item",
    placeholder: "e.g., Idiyappam, Koozh, ஆப்பம்…"
  },
  {
    id: "city-famous-food",
    category: "food",
    categoryLabel: "Food",
    text: "Name a famous food from a specific Tamil Nadu town or city",
    tamil: "தமிழக ஊரின் சிறப்பு உணவு ஒன்று",
    shortLabel: "Town-special food",
    placeholder: "e.g., Dindigul Biryani, Srivilliputhur Palkova…"
  },
  {
    id: "tamil-cooking-ingredient",
    category: "food",
    categoryLabel: "Food",
    text: "Name an ingredient used in traditional Tamil cooking",
    tamil: "தமிழ் சமையலில் பயன்படும் மூலப்பொருள்",
    shortLabel: "Cooking ingredient",
    placeholder: "e.g., Karuveppilai, Kalpasi, புளி…"
  },
  {
    id: "tamil-film-director",
    category: "coast",
    categoryLabel: "Cinema",
    text: "Name a Tamil film director",
    tamil: "தமிழ் திரைப்பட இயக்குநர் ஒருவர்",
    shortLabel: "Tamil director",
    placeholder: "e.g., Mani Ratnam, Mahendran…"
  },
  {
    id: "tamil-film-actor",
    category: "coast",
    categoryLabel: "Cinema",
    text: "Name a Tamil film actor or actress",
    tamil: "தமிழ் திரைப்பட நடிகர் அல்லது நடிகை",
    shortLabel: "Actor / actress",
    placeholder: "e.g., Sivaji Ganesan, Savitri…"
  },
  {
    id: "tamil-composer-singer",
    category: "coast",
    categoryLabel: "Music",
    text: "Name a Tamil music composer or singer",
    tamil: "தமிழ் இசையமைப்பாளர் அல்லது பாடகர்",
    shortLabel: "Composer / singer",
    placeholder: "e.g., Ilaiyaraaja, P. Susheela…"
  },
  {
    id: "classic-tamil-film",
    category: "coast",
    categoryLabel: "Cinema",
    text: "Name a classic Tamil film released before 1990",
    tamil: "1990-க்கு முன் வெளியான தமிழ் திரைப்படம்",
    shortLabel: "Pre-1990 film",
    placeholder: "e.g., Nayakan, Mullum Malarum…"
  },
  {
    id: "tamil-lyricist-poet",
    category: "temple",
    categoryLabel: "Poetry",
    text: "Name a Tamil film song's lyricist or poet",
    tamil: "தமிழ் பாடலாசிரியர் அல்லது கவிஞர்",
    shortLabel: "Lyricist / poet",
    placeholder: "e.g., Kannadasan, Vaali, தாமரை…"
  },
  {
    id: "tamil-festival",
    category: "temple",
    categoryLabel: "Culture",
    text: "Name a Tamil festival",
    tamil: "தமிழர் திருவிழா ஒன்றைக் கூறுக",
    shortLabel: "Tamil festival",
    placeholder: "e.g., Pongal, Karthigai Deepam…"
  },
  {
    id: "tamil-folk-art",
    category: "temple",
    categoryLabel: "Culture",
    text: "Name a folk art or dance form of Tamil Nadu",
    tamil: "தமிழ்நாட்டின் நாட்டுப்புறக் கலை அல்லது நடனம்",
    shortLabel: "Folk art / dance",
    placeholder: "e.g., Karagattam, Oyilattam, தெருக்கூத்து…"
  },
  {
    id: "tamil-musical-instrument",
    category: "temple",
    categoryLabel: "Music",
    text: "Name a traditional Tamil musical instrument",
    tamil: "பாரம்பரிய தமிழ் இசைக்கருவி ஒன்று",
    shortLabel: "Tamil instrument",
    placeholder: "e.g., Nadaswaram, Parai, யாழ்…"
  },
  {
    id: "classical-tamil-literature",
    category: "temple",
    categoryLabel: "Literature",
    text: "Name a classical Tamil literary work or poet",
    tamil: "சங்க / செம்மொழி தமிழ் இலக்கியம் அல்லது புலவர்",
    shortLabel: "Classical work / poet",
    placeholder: "e.g., Silappadikaram, Avvaiyar…"
  },
  {
    id: "traditional-tamil-game",
    category: "geography",
    categoryLabel: "Culture",
    text: "Name a traditional Tamil game or sport",
    tamil: "பாரம்பரிய தமிழ் விளையாட்டு ஒன்று",
    shortLabel: "Tamil game / sport",
    placeholder: "e.g., Pallanguzhi, Jallikattu, ஆடுபுலி…"
  },
  {
    id: "beach-or-hill-station",
    category: "coast",
    categoryLabel: "Travel",
    text: "Name a beach or hill station in Tamil Nadu",
    tamil: "தமிழ்நாட்டின் கடற்கரை அல்லது மலைவாசஸ்தலம்",
    shortLabel: "Beach / hill station",
    placeholder: "e.g., Valparai, Dhanushkodi…"
  },
  {
    id: "wildlife-sanctuary",
    category: "geography",
    categoryLabel: "Nature",
    text: "Name a wildlife sanctuary or national park in Tamil Nadu",
    tamil: "தமிழ்நாட்டின் வனவிலங்கு சரணாலயம் / பூங்கா",
    shortLabel: "Wildlife sanctuary",
    placeholder: "e.g., Mudumalai, Kalakkad Mundanthurai…"
  },
  {
    id: "craft-industry-town",
    category: "geography",
    categoryLabel: "Craft",
    text: "Name a Tamil Nadu town known for a specific craft or industry",
    tamil: "கைவினை அல்லது தொழிலுக்கு புகழ்பெற்ற ஊர்",
    shortLabel: "Craft / industry town",
    placeholder: "e.g., Kanchipuram, Nachiarkoil, சிவகாசி…"
  },
  {
    id: "tn-waterfall",
    category: "geography",
    categoryLabel: "Nature",
    text: "Name a waterfall in Tamil Nadu",
    tamil: "தமிழ்நாட்டின் நீர்வீழ்ச்சி ஒன்று",
    shortLabel: "Waterfall in TN",
    placeholder: "e.g., Hogenakkal, Kutralam, சுருளி…"
  },
  {
    id: "tn-university-college",
    category: "coast",
    categoryLabel: "Education",
    text: "Name a famous Tamil Nadu university or college",
    tamil: "தமிழ்நாட்டின் புகழ்பெற்ற பல்கலைக்கழகம் / கல்லூரி",
    shortLabel: "University / college",
    placeholder: "e.g., Annamalai, Loyola, CEG Guindy…"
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
    name: "Plankton",
    points: 10,
    emoji: "🥥",
    subtitle: "Everyday classic — everyone knows it!",
    cssAccent: "var(--tier-plankton)",
    sparkle: "#d49d72"
  },
  {
    id: "schooler",
    name: "Schooler",
    points: 30,
    emoji: "🍃",
    subtitle: "Popular favourite across Tamil Nadu.",
    cssAccent: "var(--tier-schooler)",
    sparkle: "#63cc84"
  },
  {
    id: "rare",
    name: "Rare",
    points: 60,
    emoji: "🌼",
    subtitle: "Freshly plucked — a thoughtful pick!",
    cssAccent: "var(--tier-rare)",
    sparkle: "#79dbe0"
  },
  {
    id: "deepcut",
    name: "Deep Cut",
    points: 85,
    emoji: "🪶",
    subtitle: "True insider knowledge of Tamil Nadu!",
    cssAccent: "var(--tier-deepcut)",
    sparkle: "#63b7f5"
  },
  {
    id: "million",
    name: "One in a Million",
    points: 100,
    emoji: "🛕",
    subtitle: "Legend-tier! A golden gopuram rarity.",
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
