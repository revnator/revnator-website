/**
 * Text rules for the editorial pass (editorial-v2.ts), kept free of Payload
 * so they can be tested on their own.
 */

// ── Text rules ──────────────────────────────────────────────────────────

/** Ordered: longer phrases first, so "an AI-native Sales OS" never becomes "an revenue platform". */
// Replacement callbacks receive groups, then the offset and the whole string.
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- String.replace passes mixed argument types
type Replacer = string | ((match: string, ...rest: any[]) => string)

/** True when `at` is the start of the text or of a sentence. */
const atStart = (all: string, at: number) => at === 0 || /[.!?:]\s+$/.test(all.slice(0, at))
const TERMS: [RegExp, Replacer][] = [
  [/\ban AI[- ]native Sales OS\b/gi, 'a revenue platform'],
  [/\bAI[- ]native Sales OS\b/gi, 'revenue platform'],
  [/\bunified Sales OS\b/g, 'unified revenue platform'],
  [/\bSales OS\b/g, 'revenue platform'],
  [/\bRevnator's AI SDR\b/g, "Revnator's Revenue Intelligence"],
  [/\bRevnator’s AI SDR\b/g, 'Revnator’s Revenue Intelligence'],
  [/\b(the )?AI SDR module\b/g, '$1Revenue Intelligence module'],
  [/\ban embedded AI SDR\b/g, 'built-in Revenue Intelligence'],
  [/\bAI[- ]Native Sequences\b/g, 'Sequences'],
  [/\bAI Sales Pipeline\b/g, 'Pipeline'],
  [/\bDaily AI Briefing\b/gi, (_m: string, at: number, all: string) => (atStart(all, at) ? 'Daily briefing' : 'daily briefing')],
  [/\bAI Suggestions Queue\b/gi, (_m: string, at: number, all: string) => (atStart(all, at) ? 'Suggestions queue' : 'suggestions queue')],
  // A mid-sentence capital left by an earlier run of this pass.
  [/(?<=[a-z,] )(Daily briefing|Suggestions queue)\b/g, (m: string) => m.toLowerCase()],
  [/\bAI-written daily briefing\b/g, 'daily briefing'],
  [/\b(S)tart(ing)? (?:a|your) free trial\b/gi, (_m: string, s: string, ing = '') => `${s === 'S' ? 'S' : 's'}ign${ing} up for the beta`],
  [/\bfree trial\b/gi, 'beta'],
  [/\bStart free\b/g, 'Sign up for beta'],
  // Claims the current plans contradict (src/seed/v2/pricing.ts): Free covers
  // 100 contacts, and Revenue Intelligence comes with Pro.
  [/\bup to (?:250|two hundred and fifty) contacts\b/g, 'up to 100 contacts'],
  [/\b(?:250|two hundred and fifty) contacts\b/g, '100 contacts'],
  [/\bAI is included on every plan rather than gated behind an enterprise tier\b/g, 'Revenue Intelligence comes with the Pro plan, not an enterprise tier'],
  [/\bAI (?:features )?(?:is |are )?included on every plan\b/g, 'Revenue Intelligence comes with the Pro plan'],
  [/\bwith AI (?:features )?(?:included )?on every plan\b/g, 'with Revenue Intelligence on the Pro plan'],
  // "AI-native" puts AI in the headline (PRODUCT.md): the platform has intelligence built in.
  // Phrases first, so the catch-all below never leaves "What actually means".
  [/\bWhat AI[- ]native (actually )?means\b/gi, (_m: string, a = '') => `What built-in intelligence ${a.toLowerCase()}means`],
  [/\bwhat AI[- ]native means\b/g, 'what built-in intelligence means'],
  [/\bis genuinely AI[- ]native,? and\b/g, 'has intelligence built in, and'],
  [/\bbuilt AI[- ]native from\b/g, 'built with intelligence in every module from'],
  [/\btruly AI[- ]native\b/g, 'built with intelligence inside'],
  [/\bNo AI, AI Add-On, AI-Native\b/g, 'no AI, AI add-on, intelligence built in'],
  [/\b(affordable|unified), AI[- ]native platform\b/g, '$1 platform with intelligence built in'],
  [/\ban AI[- ]native platform\b/gi, 'a platform with intelligence built in'],
  [/\bAI[- ]native platforms\b/gi, 'platforms with intelligence built in'],
  [/\bAI[- ]native platform\b/gi, 'platform with intelligence built in'],
  [/\bwas built AI[- ]native\b/g, 'was built with intelligence in every module'],
  [/\bis AI[- ]native\b/g, 'has intelligence built in'],
  [/\bAI[- ]native simplicity\b/g, 'simplicity with intelligence built in'],
  [/\bAI[- ]native, /g, ''],
  [/\bby AI[- ]native sequences\b/g, 'by sequences with built-in personalization'],
  // Any other "AI-native" before a word is dropped; a sentence-initial word keeps its capital.
  [/\bAI[- ]native (\w)/g, (_m: string, c: string, at: number, all: string) => (atStart(all, at) ? c.toUpperCase() : c)],
]

/** Revnator's module under its v1 name. Not applied to posts about the AI SDR category itself. */
const MODULE_TERMS: [RegExp, Replacer][] = [
  [/\b(Revnator(?:'|’)s) (?:embedded |built-in )?(?:Ctrl\+K )?AI SDR(?: assistant)?\b(?!s)/g, '$1 Revenue Intelligence'],
  [/\b(?:([Aa]nd) the\s+|(?:[Tt]he|[Aa]n?)\s+)?(?:embedded |built-in )?(?:Ctrl\+K )?AI SDR(?: assistant)?\b(?!s)/g,
    (_m: string, and?: string) => (and ? `${and} Revenue Intelligence` : 'Revenue Intelligence')],
]

/** Words that keep their capital in sentence case. Acronyms and inner capitals are kept anyway. */
const PROPER = new Set(
  [
    'Revnator', 'Revenue', 'Intelligence', 'HubSpot', 'Salesforce', 'Pipedrive', 'Gmail', 'Outlook', 'Google', 'LinkedIn',
    'WhatsApp', 'Zapier', 'Slack', 'Stripe', 'SendGrid', 'Calendly', 'Microsoft', 'Notion', 'Zoom', 'Excel', 'Apollo',
    'Instantly', 'Lemlist', 'Zoho', 'Freshsales', 'Attio', 'Close', 'Einstein', 'OpenAI', 'ChatGPT', 'Claude', 'Anthropic',
    'Gemini', 'Mistral', 'Llama', 'Ollama', 'Copper', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday',
    'Sunday', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October',
    'November', 'December', 'English', 'Markdown', 'Kanban', 'Webhooks', 'Cmd', 'Ctrl', 'Breeze', 'Folk', 'Salesflare',
    'Artisan', 'Hunter', 'Clearbit', 'Groq', 'Cohere', 'Desktop',
  ].map((w) => w.toLowerCase()),
)
// "Revenue" and "Intelligence" only keep their capitals as the module name.
const MODULE_NAME = /\bRevenue Intelligence\b/


function keepCase(word: string, phrase: string): boolean {
  // A possessive is judged on its name: "Revnator's" keeps its capital.
  const bare = word.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, '').replace(/['’]s$/, '')
  if (!bare) return true
  if (/\d/.test(bare)) return true
  if (bare === 'I') return true
  if (bare.length > 1 && bare === bare.toUpperCase()) return true // CRM, AI, B2B
  if (/^[A-Z]{2,}s$/.test(bare)) return true // SDRs, CRMs, APIs
  if (/^[A-Z]{2,}[a-z]/.test(bare)) return true // OAuth
  if (/[a-z][A-Z]/.test(bare)) return true // HubSpot, LinkedIn, SaaS
  const lower = bare.toLowerCase()
  if ((lower === 'revenue' || lower === 'intelligence') && !MODULE_NAME.test(phrase)) return false
  return PROPER.has(lower)
}

/** True when most longer words start with a capital: a Title Case heading. */
function isTitleCase(s: string): boolean {
  const words = s.split(/\s+/).slice(1).filter((w) => /^[A-Za-z]{4,}/.test(w) && !keepCase(w, s))
  if (words.length < 2) return false
  const caps = words.filter((w) => /^[A-Z]/.test(w)).length
  return caps / words.length >= 0.6
}

function sentenceCase(s: string, force = false): string {
  if (!force && !isTitleCase(s)) return s
  let start = true
  return s
    .split(/(\s+)/)
    .map((tok) => {
      if (/^\s+$/.test(tok) || !tok) return tok
      const lower = (part: string) => part.replace(/^([^A-Za-z]*)([A-Z])/, (_, p: string, c: string) => p + c.toLowerCase())
      // Each part of a hyphenated word is judged on its own: "AI-Powered" → "AI-powered".
      const out = tok
        .split('-')
        .map((part, i) => ((i === 0 && start) || keepCase(part, s) ? part : lower(part)))
        .join('-')
      start = /[.?!]$/.test(tok) // capitalise again only after a full stop, not after a colon
      return out
    })
    .join('')
}

/** Dashes in a title or heading become a colon. */
function titleDashes(s: string): string {
  return s.replace(/\s+[—–]\s+|\s+-\s+(?=\S)|\s*—\s*|\s+--\s+/g, ': ').replace(/:\s*:/g, ':')
}

/** One dash used as punctuation: an em dash, a spaced en dash, a spaced hyphen or "--". */
const DASH = String.raw`(?:\s*—\s*|\s+–\s+|(?<=\S)\s+-\s+(?=\S)|\s+--\s+)`
const PAIRED = new RegExp(`${DASH}([^.!?—–:;]{1,140}?)${DASH}`, 'g')
const SINGLE = new RegExp(DASH, 'g')

/**
 * Dashes in body text. A pair around an aside becomes parentheses; a single
 * dash becomes a colon, or a comma when the text already has a colon.
 * Numeric ranges keep a plain hyphen.
 */
function bodyDashes(s: string): string {
  let out = s.replace(/(\d)\s+[-–—]\s+(\d)/g, '$1-$2').replace(PAIRED, (_m: string, aside: string, at: number, all: string) => {
    // An aside that closes an introductory clause ("As the team grows (…), the plan")
    // keeps the comma the clause needs. It only counts when a new subject follows.
    const sentence = all.slice(0, at).split(/[.!?]\s+/).pop() ?? ''
    const after = all.slice(at + _m.length)
    const intro =
      /^(As|For|When|If|Because|Once|While|After|Before|Although|Since|Until|With|In)\b/.test(sentence) &&
      !sentence.includes(',') &&
      /^(the|a|an|you|we|it|they|this|that|your|our|their|most|each|every|there)\b/i.test(after)
    return ` (${aside})${intro ? ',' : ''} `
  })
  // A single dash before a conjunction is a comma; otherwise a colon, unless
  // its sentence has a colon already.
  out = out.replace(new RegExp(`${DASH}(?=(but|and|or|so|yet|because|which|while)\\b)`, 'g'), ', ')
  out = out.replace(SINGLE, (_m: string, at: number, all: string) => {
    const start = Math.max(all.lastIndexOf('. ', at), all.lastIndexOf('? ', at), all.lastIndexOf('! ', at))
    const endAt = all.slice(at + _m.length).search(/[.!?](\s|$)/)
    const sentence = all.slice(start + 1, endAt === -1 ? undefined : at + _m.length + endAt)
    return sentence.includes(':') ? ', ' : ': '
  })
  return out
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')')
    .replace(/\)\s+([.,;:!?])/g, ')$1')
    .replace(/[,:]\s*([.,;:!?)])/g, '$1')
}

// The cast picks the replace() overload; a string and a function are both valid.
/** `category`: the post is about AI SDRs as a product category, so the module rename is skipped. */
export type TextOptions = { category?: boolean }
const apply = (s: string, rules: [RegExp, Replacer][]) => rules.reduce((acc, [re, to]) => acc.replace(re, to as string), s)
const applyTerms = (s: string, o: TextOptions) => apply(o.category ? s : apply(s, MODULE_TERMS), TERMS)
export const fixTitle = (s: string, o: TextOptions = {}) => sentenceCase(titleDashes(applyTerms(s, o)))
export const fixBody = (s: string, o: TextOptions = {}) => bodyDashes(applyTerms(s, o))
/**
 * Headings are always short labels, so they get sentence case even when only
 * a few words are capitalised ("A revenue platform Is Not Just a CRM"), which
 * the Title Case test in fixTitle lets through.
 */
export const fixHeading = (s: string, o: TextOptions = {}) => sentenceCase(titleDashes(applyTerms(s, o)), true)
