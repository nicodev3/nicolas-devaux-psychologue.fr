const STORAGE_PREFIX = 'homeReveal:v1:';
const PENDING_CLASS = 'home-reveal-pending';

/** Le stockage peut être bloqué (navigation privée, réglages) : l'animation ne doit jamais en dépendre. */
function wasRevealed(id: string): boolean {
  try {
    return sessionStorage.getItem(STORAGE_PREFIX + id) !== null;
  } catch {
    return false;
  }
}

function rememberRevealed(id: string) {
  try {
    sessionStorage.setItem(STORAGE_PREFIX + id, '1');
  } catch {
    // Sans stockage, l'animation se rejoue simplement à la prochaine visite.
  }
}

function initHomeReveal() {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Seuil en pixels d'écran et non en part de section : une section très haute reste toujours révélable.
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        el.classList.remove(PENDING_CLASS);
        if (el.dataset.homeReveal) rememberRevealed(el.dataset.homeReveal);
        observer.unobserve(el);
      });
    },
    { rootMargin: '0px 0px -10% 0px' },
  );

  document.querySelectorAll<HTMLElement>('[data-home-reveal]').forEach((el) => {
    const id = el.dataset.homeReveal;
    if (!id || wasRevealed(id)) return;
    // Ce qui est déjà à l'écran (ou au-dessus) n'est jamais masqué.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add(PENDING_CLASS);
    observer.observe(el);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initHomeReveal);
} else {
  initHomeReveal();
}
