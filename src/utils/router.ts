export function getCurrentPath(): string {
  const raw = window.location.pathname || '/';
  if (raw.length > 1 && raw.endsWith('/')) {
    return raw.slice(0, -1);
  }
  return raw;
}

const scrollToHash = (hash: string, delay: number) => {
  window.setTimeout(() => {
    const el = document.getElementById(hash);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, delay);
};

export function navigateTo(to: string): void {
  const [rawPath, hash] = to.split('#');
  const targetPath = rawPath || '/';
  const currentPath = getCurrentPath();

  if (targetPath === currentPath) {
    if (hash) scrollToHash(hash, 0);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const go = () => {
    window.history.pushState({}, '', to);
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    window.dispatchEvent(new Event('rw:enter'));
    if (hash) scrollToHash(hash, 160);
  };

  // Sayfa geçiş perdesi: önce perde kapanır, sonra sayfa değişir ve perde açılır
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    go();
    return;
  }
  window.dispatchEvent(new Event('rw:leave'));
  window.setTimeout(go, 560);
}
