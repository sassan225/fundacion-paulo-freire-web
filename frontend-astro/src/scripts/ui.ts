/* Comportamiento global: accesibilidad (tamaño de texto / alto contraste), menú móvil y boletín. */

const root = document.documentElement;
const SCALES = [0.9, 1, 1.15, 1.3];

function getScale(): number {
  const v = parseFloat(getComputedStyle(root).getPropertyValue('--text-scale'));
  return Number.isFinite(v) && v > 0 ? v : 1;
}
function setScale(v: number) {
  root.style.setProperty('--text-scale', String(v));
  try { localStorage.setItem('fpf-text-scale', String(v)); } catch { /* sin almacenamiento */ }
  syncA11y();
}
function setContrast(high: boolean) {
  root.setAttribute('data-contrast', high ? 'high' : 'normal');
  try { localStorage.setItem('fpf-contrast', high ? 'high' : 'normal'); } catch { /* sin almacenamiento */ }
  syncA11y();
}
function syncA11y() {
  const s = getScale();
  const high = root.getAttribute('data-contrast') === 'high';
  document.querySelectorAll<HTMLElement>('[data-a11y]').forEach((b) => {
    const a = b.dataset.a11y;
    if (a === 'contrast') b.setAttribute('aria-pressed', String(high));
    else b.setAttribute('aria-pressed', String((a === 'reset' && s === 1) || (a === 'smaller' && s < 1) || (a === 'larger' && s > 1)));
  });
}
document.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-a11y]');
  if (!b) return;
  const s = getScale();
  const i = SCALES.findIndex((x) => Math.abs(x - s) < 0.001);
  const cur = i === -1 ? 1 : i;
  switch (b.dataset.a11y) {
    case 'smaller': setScale(SCALES[Math.max(0, cur - 1)]); break;
    case 'larger': setScale(SCALES[Math.min(SCALES.length - 1, cur + 1)]); break;
    case 'reset': setScale(1); break;
    case 'contrast': setContrast(root.getAttribute('data-contrast') !== 'high'); break;
  }
});
syncA11y();

/* Menú móvil */
const menu = document.getElementById('menu-movil');
const openBtn = document.getElementById('menu-open');
const closeBtn = document.getElementById('menu-close');
function toggleMenu(open: boolean) {
  if (!menu || !openBtn) return;
  menu.hidden = !open;
  openBtn.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
  (open ? closeBtn : openBtn)?.focus();
}
openBtn?.addEventListener('click', () => toggleMenu(true));
closeBtn?.addEventListener('click', () => toggleMenu(false));
menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggleMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu && !menu.hidden) toggleMenu(false); });
window.matchMedia('(min-width: 1101px)').addEventListener('change', (m) => { if (m.matches) toggleMenu(false); });

/* Boletín (sin endpoint todavía: solo valida) */
document.querySelectorAll<HTMLFormElement>('[data-newsletter]').forEach((form) => {
  const msg = document.querySelector<HTMLElement>('[data-newsletter-msg]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector<HTMLInputElement>('input[type=email]')!;
    if (!input.value || !input.checkValidity()) {
      if (msg) msg.textContent = 'Escribe un correo válido, por ejemplo tu@correo.com.';
      input.focus();
      return;
    }
    // TODO(backend): enviar a la API de suscripción cuando exista.
    if (msg) msg.textContent = 'Gracias. La suscripción se activará cuando el boletín esté conectado.';
  });
});
