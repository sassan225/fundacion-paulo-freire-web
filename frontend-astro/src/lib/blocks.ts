/**
 * Utilidades para los campos "Rich text (Blocks)" de Strapi 5
 * (programa.acciones_clave, seccion-institucional.contenido).
 */
import type { BlockNode } from './types';
import { mediaUrl } from './media';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function inline(nodes: BlockNode[] = []): string {
  return nodes
    .map((n) => {
      if (n.type === 'text') {
        let t = esc(n.text);
        if (n.code) t = `<code>${t}</code>`;
        if (n.bold) t = `<strong>${t}</strong>`;
        if (n.italic) t = `<em>${t}</em>`;
        if (n.underline) t = `<u>${t}</u>`;
        if (n.strikethrough) t = `<s>${t}</s>`;
        return t;
      }
      if (n.type === 'link') {
        const safe = /^(https?:|mailto:|tel:|\/|#)/i.test(n.url) ? n.url : '#';
        return `<a href="${esc(safe)}">${inline(n.children)}</a>`;
      }
      return inline((n as { children?: BlockNode[] }).children);
    })
    .join('');
}

/** Blocks → HTML seguro (se escapa todo el texto). */
export function blocksToHtml(blocks?: BlockNode[] | null): string {
  if (!blocks?.length) return '';
  return blocks
    .map((b) => {
      switch (b.type) {
        case 'paragraph': {
          const html = inline(b.children);
          return html.trim() ? `<p>${html}</p>` : '';
        }
        case 'heading':
          return `<h${b.level}>${inline(b.children)}</h${b.level}>`;
        case 'quote':
          return `<blockquote>${inline(b.children)}</blockquote>`;
        case 'image': {
          if (!b.image?.url) return '';
          const src = esc(mediaUrl(b.image.url));
          const alt = esc(b.image.alternativeText || b.image.caption || '');
          const caption = b.image.caption ? `<figcaption>${esc(b.image.caption)}</figcaption>` : '';
          return `<figure><img src="${src}" alt="${alt}">${caption}</figure>`;
        }
        case 'list': {
          const tag = b.format === 'ordered' ? 'ol' : 'ul';
          return `<${tag}>${b.children.map((li) => `<li>${inline((li as { children: BlockNode[] }).children)}</li>`).join('')}</${tag}>`;
        }
        default:
          return '';
      }
    })
    .join('');
}

function plain(nodes: BlockNode[] = []): string {
  return nodes
    .map((n) => (n.type === 'text' ? n.text : plain((n as { children?: BlockNode[] }).children)))
    .join('');
}

/** Blocks → texto plano (párrafos separados por salto de línea). */
export function blocksToText(blocks?: BlockNode[] | null): string {
  if (!blocks?.length) return '';
  return blocks
    .map((b) => {
      if (b.type === 'list') return b.children.map((li) => plain((li as { children: BlockNode[] }).children)).join('\n');
      return plain((b as { children?: BlockNode[] }).children);
    })
    .filter((t) => t.trim())
    .join('\n');
}

export interface ItemLista {
  texto: string;
  /** Texto inicial en negrita, si lo hay (p. ej. "Apoyo a Familias y Comunidad") */
  titulo: string;
  /** Resto del texto después de la negrita */
  resto: string;
}

/** Ítems de lista (o, si no hay listas, cada párrafo) de un campo blocks. */
export function blocksToItems(blocks?: BlockNode[] | null): ItemLista[] {
  if (!blocks?.length) return [];
  const lis: BlockNode[][] = [];
  for (const b of blocks) {
    if (b.type === 'list') b.children.forEach((li) => lis.push((li as { children: BlockNode[] }).children));
  }
  if (!lis.length) {
    for (const b of blocks) if (b.type === 'paragraph' && plain(b.children).trim()) lis.push(b.children);
  }
  return lis.map((children) => {
    const texto = plain(children).trim();
    let titulo = '';
    for (const n of children) {
      if (n.type === 'text' && n.bold) titulo += n.text;
      else break;
    }
    titulo = titulo.trim();
    const resto = titulo ? texto.slice(texto.indexOf(titulo) + titulo.length).replace(/^[\s:–—.-]+/, '').trim() : '';
    return { texto, titulo, resto };
  });
}
