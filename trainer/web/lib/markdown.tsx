import { useEffect, useMemo, useRef, type MouseEvent } from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

marked.setOptions({ gfm: true, breaks: false });

function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

/** Rewrites relative links to Markdown files (e.g. ../../../03-database-services.md#rds) into in-app note links. */
function rewriteLinks(html: string, base: string): string {
  return html.replace(/href="([^"]+)"/g, (m, raw: string) => {
    const hrefValue = raw.replace(/&amp;/g, '&');
    if (/^([a-z]+:|#|\/)/i.test(hrefValue)) return /^https?:/i.test(hrefValue) ? `${m} target="_blank" rel="noreferrer"` : m;
    const [p, anchor] = hrefValue.split('#');
    if (!/\.(md|txt)$/i.test(p)) return m;
    const resolved = new URL(p, `http://x/${base}`).pathname.replace(/^\//, '');
    const target = `#/notes?f=${encodeURIComponent(decodeURIComponent(resolved))}${anchor ? `&a=${encodeURIComponent(anchor)}` : ''}`;
    return `href="${target}"`;
  });
}

export function renderMarkdown(src: string, opts: { anchors?: boolean; base?: string } = {}): string {
  let html = marked.parse(src, { async: false }) as string;
  if (opts.anchors) {
    html = html.replace(/<h([1-4])>(.*?)<\/h\1>/g, (_m, level: string, inner: string) => `<h${level} id="${slug(inner)}">${inner}</h${level}>`);
  }
  html = rewriteLinks(html, opts.base ?? '');
  return DOMPurify.sanitize(html, { ADD_ATTR: ['target', 'id'] });
}

/** Heading for an anchor: exact id, else GitHub-style slugs (`#4-quyết-định-allow--deny`) matched against ours or the heading text (diacritics and repeated hyphens dropped). */
export function findAnchor(root: ParentNode, anchor: string): HTMLElement | null {
  let raw = anchor;
  try {
    raw = decodeURIComponent(anchor);
  } catch {
    // malformed escape → use as is
  }
  const norm = (s: string) => slug(s).replace(/-+/g, '-').replace(/^-|-$/g, '');
  const want = norm(raw);
  // Heading ids come from the rendered HTML, so `&` or a quote leaves "amp" / "quot" in them; the heading's own text matches
  // the GitHub form of the links in the study files.
  return [...root.querySelectorAll<HTMLElement>('[id]')].find((el) => el.id === raw || (want && (norm(el.id) === want || (/^H[1-6]$/.test(el.tagName) && norm(el.textContent ?? '') === want)))) ?? null;
}

// Mermaid is only used by a few notes: load it from the CDN on first use (no bundle or lockfile cost); offline → the code block stays.
const MERMAID_URL = 'https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.min.js';
interface MermaidApi {
  initialize(cfg: object): void;
  render(id: string, src: string): Promise<{ svg: string }>;
}
let mermaidLoad: Promise<MermaidApi> | undefined;
let mermaidSeq = 0;

function loadMermaid(): Promise<MermaidApi> {
  mermaidLoad ??= new Promise<MermaidApi>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = MERMAID_URL;
    s.onload = () => {
      const m = (window as unknown as { mermaid: MermaidApi }).mermaid;
      m.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'default' });
      resolve(m);
    };
    s.onerror = () => {
      mermaidLoad = undefined;
      s.remove();
      reject(new Error('mermaid'));
    };
    document.head.appendChild(s);
  });
  return mermaidLoad;
}

/** ```mermaid blocks → SVG diagrams (each on its own: a syntax error keeps that block as code). */
async function renderDiagrams(root: HTMLElement) {
  const blocks = [...root.querySelectorAll<HTMLElement>('pre > code.language-mermaid')];
  if (!blocks.length) return;
  let mermaid: MermaidApi;
  try {
    mermaid = await loadMermaid();
  } catch {
    return;
  }
  for (const code of blocks) {
    const pre = code.parentElement;
    if (!pre?.isConnected) continue;
    try {
      const { svg } = await mermaid.render(`mmd-${++mermaidSeq}`, code.textContent ?? '');
      const div = document.createElement('div');
      div.className = 'mermaid-diagram';
      div.innerHTML = svg;
      pre.replaceWith(div);
    } catch {
      // invalid diagram → keep the source
    }
  }
}

/** `base` = directory (relative to the repo root, with trailing slash) used to resolve relative links. */
export function Markdown({ text, className = '', anchors = false, base = '' }: { text: string; className?: string; anchors?: boolean; base?: string }) {
  const html = useMemo(() => renderMarkdown(text ?? '', { anchors, base }), [text, anchors, base]);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current && html.includes('language-mermaid')) void renderDiagrams(ref.current);
  }, [html]);
  // in-page links (a note's table of contents): scroll instead of letting the hash router treat "#section" as a route
  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    const a = (e.target as HTMLElement).closest('a');
    const h = a?.getAttribute('href') ?? '';
    if (!h.startsWith('#') || h.startsWith('#/') || !ref.current) return;
    e.preventDefault();
    findAnchor(ref.current, h.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  };
  return <div ref={ref} className={`md ${className}`} onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Inline Markdown (no wrapping <p>) for option texts and short labels. */
export function InlineMarkdown({ text }: { text: string }) {
  const html = useMemo(() => DOMPurify.sanitize(marked.parseInline(text ?? '', { async: false }) as string), [text]);
  return <span className="md-inline" dangerouslySetInnerHTML={{ __html: html }} />;
}
