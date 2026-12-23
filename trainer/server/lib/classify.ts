// Heuristics used by the importer (and as hints by the validator) to tag questions with
// AWS services and concept tags. The exam domain / task come from the mock explanations.
import type { Taxonomy } from '../../shared/types.ts';

interface Matcher {
  name: string;
  topic?: string;
  re: RegExp;
  needle: string; // [v5] lower-case literal the text must contain (whitespace collapsed) — skips the regex for most texts
}

/** The literal core of a match pattern, lower case, single spaces: a text without it can never match. */
const needleOf = (pattern: string) => pattern.replace(/\*$/, '').toLowerCase().replace(/\s+/g, ' ').trim();

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildRegex(pattern: string, caseSensitive: boolean): RegExp {
  const prefix = pattern.endsWith('*');
  const core = prefix ? pattern.slice(0, -1) : pattern;
  const body = escapeRe(core).replace(/\s+/g, '\\s+');
  const tail = prefix ? '[A-Za-z0-9-]*' : '(?![A-Za-z0-9])';
  return new RegExp(`(?<![A-Za-z0-9])${body}${tail}`, caseSensitive ? 'g' : 'gi');
}

const matcherCache = new WeakMap<Taxonomy, { services: Matcher[]; features: Matcher[] }>();

function matchers(tax: Taxonomy) {
  let m = matcherCache.get(tax);
  if (m) return m;
  const services: Matcher[] = [];
  for (const [name, def] of Object.entries(tax.services)) {
    for (const p of def.match ?? []) {
      // single-word service names are proper nouns → case-sensitive; phrases are not
      services.push({ name, topic: def.topic, re: buildRegex(p, !/\s/.test(p.replace(/\*$/, ''))), needle: needleOf(p) });
    }
  }
  const features: Matcher[] = [];
  for (const [name, patterns] of Object.entries(tax.features)) {
    for (const p of patterns ?? []) {
      const core = p.replace(/\*$/, '');
      const acronym = /^[A-Z0-9-]+$/.test(core) && /[A-Z]/.test(core);
      features.push({ name, re: buildRegex(p, acronym), needle: needleOf(p) });
    }
  }
  m = { services, features };
  matcherCache.set(tax, m);
  return m;
}

interface Hit {
  name: string;
  start: number;
  end: number;
}

/** Return matcher names found in `text`, longest match wins on overlaps, ordered by position. */
function detect(text: string, list: Matcher[]): string[] {
  const hits: Hit[] = [];
  const folded = text.toLowerCase().replace(/\s+/g, ' ');
  for (const m of list) {
    if (!folded.includes(m.needle)) continue;
    m.re.lastIndex = 0;
    for (const x of text.matchAll(m.re)) {
      hits.push({ name: m.name, start: x.index ?? 0, end: (x.index ?? 0) + x[0].length });
    }
  }
  hits.sort((a, b) => b.end - b.start - (a.end - a.start) || a.start - b.start);
  const taken: Hit[] = [];
  for (const h of hits) {
    if (taken.some((t) => h.start < t.end && t.start < h.end && t.name !== h.name)) continue;
    taken.push(h);
  }
  taken.sort((a, b) => a.start - b.start);
  return [...new Set(taken.map((h) => h.name))];
}

export function detectServices(text: string, tax: Taxonomy): string[] {
  return detect(text, matchers(tax).services);
}

export function detectFeatures(text: string, tax: Taxonomy): string[] {
  return detect(text, matchers(tax).features);
}

export function serviceTopic(service: string, tax: Taxonomy): string | undefined {
  return tax.services[service]?.topic;
}

/** Majority topic of the given services (first one wins ties). */
export function topicFromServices(services: string[], tax: Taxonomy): string | undefined {
  const count = new Map<string, number>();
  for (const s of services) {
    const t = serviceTopic(s, tax);
    if (t) count.set(t, (count.get(t) ?? 0) + 1);
  }
  let best: string | undefined;
  let bestN = 0;
  for (const [t, n] of count) if (n > bestN) [best, bestN] = [t, n];
  return best;
}
