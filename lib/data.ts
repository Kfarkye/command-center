export interface LinkItem {
  label: string;
  url: string;
  tag: string;
  icon: string;
  iconStyle: "green" | "blue" | "purple" | "neutral" | "amber";
}

export interface LinkSection {
  title: string;
  items: LinkItem[];
}

export interface KeySlot {
  id: string;
  label: string;
  hint: string;
}

export interface KeyGroup {
  label: string;
  slots: KeySlot[];
}

export const LINK_SECTIONS: LinkSection[] = [
  {
    title: "Supabase",
    items: [
      { label: "Sports DB — API Keys",      url: "https://supabase.com/dashboard/project/qffzvrnbzabcokqqrwbv/settings/api", tag: "qffzvrnbzabcokqqrwbv",  icon: "🗄", iconStyle: "green" },
      { label: "Sports DB — SQL Editor",    url: "https://supabase.com/dashboard/project/qffzvrnbzabcokqqrwbv/editor",       tag: "tables / queries",      icon: "⌗", iconStyle: "green" },
      { label: "Sports DB — Edge Functions",url: "https://supabase.com/dashboard/project/qffzvrnbzabcokqqrwbv/functions",     tag: "80+ functions deployed", icon: "⚡", iconStyle: "green" },
      { label: "Sports DB — Logs",          url: "https://supabase.com/dashboard/project/qffzvrnbzabcokqqrwbv/logs/edge-functions", tag: "edge function logs", icon: "📋", iconStyle: "green" },
      { label: "Main DB — API Keys",        url: "https://supabase.com/dashboard/project/hixjxztrblfjbwavyyph/settings/api", tag: "hixjxztrblfjbwavyyph",  icon: "🗄", iconStyle: "blue" },
      { label: "Main DB — SQL Editor",      url: "https://supabase.com/dashboard/project/hixjxztrblfjbwavyyph/editor",       tag: "hixjxztrblfjbwavyyph",  icon: "⌗", iconStyle: "blue" },
      { label: "SportsSync API — Dashboard",url: "https://supabase.com/dashboard/project/hylnixnuabtnmjcdnujm",              tag: "hylnixnuabtnmjcdnujm",  icon: "🗄", iconStyle: "purple" },
      { label: "SportsSync API — Functions",url: "https://supabase.com/dashboard/project/hylnixnuabtnmjcdnujm/functions",     tag: "sync + match-context",   icon: "⚡", iconStyle: "purple" },
    ],
  },
  {
    title: "Vercel",
    items: [
      { label: "The Drip — Deployments",  url: "https://vercel.com/kfarkye/drip-wc26/deployments",                    tag: "drip-wc26 · last good: 1dca565",  icon: "▲", iconStyle: "neutral" },
      { label: "SportsSync API",            url: "https://sportsync-api.vercel.app",                                  tag: "sportsync-api · $149/mo",           icon: "▲", iconStyle: "neutral" },
      { label: "Sportsync — Live",        url: "https://sportsync-ai-live-analytics.vercel.app/",                   tag: "sportsync-ai-live-analytics",       icon: "▲", iconStyle: "neutral" },
      { label: "Touchpoint Grid",           url: "https://touchpoint-grid.vercel.app/",                               tag: "healthcare recruiting · 78 candidates", icon: "▲", iconStyle: "purple" },
      { label: "All Deployments",            url: "https://vercel.com/ro-uter/~/deployments",                          tag: "vercel.com/ro-uter",                  icon: "▲", iconStyle: "neutral" },
    ],
  },
  {
    title: "Products",
    items: [
      { label: "The Drip",       url: "https://thedrip.to",               tag: "thedrip.to · sports intel",      icon: "💧", iconStyle: "amber"   },
      { label: "Wage Level",     url: "https://wagelevel.fyi",            tag: "wagelevel.fyi · H-1B wages",     icon: "📊", iconStyle: "blue"    },
      { label: "Per Diem",       url: "https://perdiem.fyi",              tag: "perdiem.fyi · travel clinicians",icon: "🏥", iconStyle: "purple"  },
      { label: "State Licensing",url: "https://statelicensingreference.com", tag: "417 pages · 8 specialties",   icon: "📋", iconStyle: "purple"  },
    ],
  },
  {
    title: "Analytics & Dev",
    items: [
      { label: "GSC — thedrip.to",    url: "https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Athedrip.to",   tag: "deindex fix in progress", icon: "🔍", iconStyle: "neutral" },
      { label: "GSC — wagelevel.fyi", url: "https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Awagelevel.fyi", tag: "H-1B window · Mar 4–19",  icon: "🔍", iconStyle: "neutral" },
      { label: "GitHub — Kfarkye",    url: "https://github.com/Kfarkye",                 tag: "all repos",                icon: "🐙", iconStyle: "neutral" },
      { label: "perdiem-pseo repo",   url: "https://github.com/Kfarkye/perdiem-pseo",    tag: "statelicensingreference.com", icon: "🐙", iconStyle: "neutral" },
    ],
  },
];

export const STATUS_ITEMS = [
  { label: "Sports DB",    sub: "qffzvrnb" },
  { label: "Main DB",      sub: "hixjxztr" },
  { label: "SportsSync",   sub: "hylnixnu" },
  { label: "The Drip",     sub: "thedrip.to" },
  { label: "wagelevel.fyi",sub: "H-1B tool" },
];

export const KEY_GROUPS: KeyGroup[] = [
  {
    label: "Supabase",
    slots: [
      { id: "sports-anon",    label: "Sports DB — Anon Key",     hint: "eyJ..." },
      { id: "sports-service", label: "Sports DB — Service Role", hint: "eyJ..." },
      { id: "main-anon",      label: "Main DB — Anon Key",       hint: "eyJ..." },
      { id: "main-service",   label: "Main DB — Service Role",   hint: "eyJ..." },
      { id: "api-anon",       label: "SportsSync API — Anon Key",hint: "eyJ..." },
      { id: "api-service",    label: "SportsSync API — Service",  hint: "eyJ..." },
    ],
  },
  {
    label: "AI Providers",
    slots: [
      { id: "anthropic", label: "Anthropic API Key", hint: "sk-ant-..." },
      { id: "gemini",    label: "Gemini API Key",    hint: "AIza..." },
      { id: "openai",    label: "OpenAI API Key",    hint: "sk-..." },
    ],
  },
  {
    label: "Deployment",
    slots: [
      { id: "vercel", label: "Vercel Token", hint: "vercel_..." },
    ],
  },
];
