import type { AddressPreference, VerdictLevel } from "@/types/verdict";

export const MAX_CONFESSION_LENGTH = 400;

export const ADDRESS_OPTIONS: readonly {
  value: AddressPreference;
  label: string;
}[] = [
  { value: "girl", label: "Girl" },
  { value: "boy", label: "Boy" },
  { value: "neutral", label: "Neutral" },
] as const;

export const CONFESSION_PLACEHOLDERS: readonly string[] = [
  "bro my boyfriend hasn't texted me in 3 days...",
  "my exam is tomorrow and i haven't opened the book...",
  "i accidentally liked his 2019 picture...",
  "i got selected for my dream internship...",
];

export const CONFESSION_PRESETS: readonly {
  label: string;
  text: string;
  tone: "warm" | "cool";
}[] = [
  {
    label: "boyfriend ghosted 3 days",
    text: "bro my boyfriend hasn't texted me in 3 days...",
    tone: "warm",
  },
  {
    label: "exam tomorrow, zero prep",
    text: "my exam is tomorrow and i haven't opened the book...",
    tone: "warm",
  },
  {
    label: "liked his 2019 pic",
    text: "i accidentally liked his 2019 picture...",
    tone: "warm",
  },
  {
    label: "got my dream internship!",
    text: "i got selected for my dream internship...",
    tone: "cool",
  },
];

export const LOADING_MESSAGES: readonly string[] = [
  "Consulting the council of bad decisions...",
  "Your group chat is being consulted...",
  "Calculating the level of delusion...",
  "The jury is fighting...",
  "Your fate is being microwaved...",
  "Checking whether you need therapy or just sleep...",
];

export interface VerdictVisualConfig {
  key: VerdictLevel;
  label: string;
  heatTag: string;
  stampText: string;
  marginNote: string;
  cardBgClass: string;
  cardTextClass: string;
  badgeBgClass: string;
  badgeTextClass: string;
  stampClass: string;
  dividerClass: string;
  boxBgClass: string;
  boxTextClass: string;
  punchlineBgClass: string;
  punchlineTextClass: string;
  shortDesc: string;
}

export const VERDICT_ORDER: readonly VerdictLevel[] = [
  "COOKED",
  "SLIGHTLY COOKED",
  "NOT COOKED",
  "COOKING",
  "ABSOLUTELY COOKING",
];

export const VERDICT_CONFIGS: Record<VerdictLevel, VerdictVisualConfig> = {
  COOKED: {
    key: "COOKED",
    label: "COOKED",
    heatTag: "96% CHARRED",
    stampText: "WELL DONE / RIP",
    marginNote: "↳ start packing your emotional suitcase",
    cardBgClass: "bg-[#E6533D]",
    cardTextClass: "text-[#FFF5DF]",
    badgeBgClass: "bg-[#211D19]",
    badgeTextClass: "text-[#F6D34A]",
    stampClass: "border-[#FFF5DF] bg-[#211D19] text-[#FFF5DF] -rotate-3",
    dividerClass: "border-[#FFF5DF]/40",
    boxBgClass: "bg-[#211D19]/90",
    boxTextClass: "text-[#FFF5DF]",
    punchlineBgClass: "bg-[#211D19]",
    punchlineTextClass: "text-[#F6D34A]",
    shortDesc: "Extra crispy. Damage control has left the building.",
  },
  "SLIGHTLY COOKED": {
    key: "SLIGHTLY COOKED",
    label: "SLIGHTLY COOKED",
    heatTag: "58% TOASTY",
    stampText: "DAMAGE CONTROL",
    marginNote: "↳ salvageable if you move fast",
    cardBgClass: "bg-[#F3B49A]",
    cardTextClass: "text-[#211D19]",
    badgeBgClass: "bg-[#FFF5DF]",
    badgeTextClass: "text-[#211D19]",
    stampClass: "border-[#E6533D] bg-[#FFF5DF] text-[#E6533D] rotate-2",
    dividerClass: "border-[#211D19]/30",
    boxBgClass: "bg-[#FFF5DF]",
    boxTextClass: "text-[#211D19]",
    punchlineBgClass: "bg-[#211D19]",
    punchlineTextClass: "text-[#FFF5DF]",
    shortDesc: "Medium heat. Embarrassing, yes, but survivable.",
  },
  "NOT COOKED": {
    key: "NOT COOKED",
    label: "NOT COOKED",
    heatTag: "12% CHILL",
    stampText: "FALSE ALARM",
    marginNote: "↳ you are spiraling over nothing",
    cardBgClass: "bg-[#FFF5DF]",
    cardTextClass: "text-[#211D19]",
    badgeBgClass: "bg-[#B9A7E8]",
    badgeTextClass: "text-[#211D19]",
    stampClass: "border-[#3448D6] bg-[#FFF5DF] text-[#3448D6] -rotate-2",
    dividerClass: "border-[#211D19]/25",
    boxBgClass: "bg-[#B9A7E8]/35",
    boxTextClass: "text-[#211D19]",
    punchlineBgClass: "bg-[#3448D6]",
    punchlineTextClass: "text-[#FFF5DF]",
    shortDesc: "False alarm. Unclench and touch some grass.",
  },
  COOKING: {
    key: "COOKING",
    label: "COOKING",
    heatTag: "82% SIZZLING",
    stampText: "LET THEM COOK",
    marginNote: "↳ momentum is actually real",
    cardBgClass: "bg-[#3448D6]",
    cardTextClass: "text-[#FFF5DF]",
    badgeBgClass: "bg-[#F6D34A]",
    badgeTextClass: "text-[#211D19]",
    stampClass: "border-[#211D19] bg-[#F6D34A] text-[#211D19] rotate-2",
    dividerClass: "border-[#FFF5DF]/35",
    boxBgClass: "bg-[#FFF5DF]",
    boxTextClass: "text-[#211D19]",
    punchlineBgClass: "bg-[#F6D34A]",
    punchlineTextClass: "text-[#211D19]",
    shortDesc: "Quiet momentum. Stay locked in, chef.",
  },
  "ABSOLUTELY COOKING": {
    key: "ABSOLUTELY COOKING",
    label: "ABSOLUTELY COOKING",
    heatTag: "100% MICHELIN",
    stampText: "ELITE MOTION",
    marginNote: "↳ main character energy verified",
    cardBgClass: "bg-[#F6D34A]",
    cardTextClass: "text-[#211D19]",
    badgeBgClass: "bg-[#211D19]",
    badgeTextClass: "text-[#FFF5DF]",
    stampClass: "border-[#211D19] bg-[#E6533D] text-[#FFF5DF] -rotate-3",
    dividerClass: "border-[#211D19]/30",
    boxBgClass: "bg-[#FFF5DF]",
    boxTextClass: "text-[#211D19]",
    punchlineBgClass: "bg-[#211D19]",
    punchlineTextClass: "text-[#F6D34A]",
    shortDesc: "Five-star chef. Zero notes. Group chat victory.",
  },
};
