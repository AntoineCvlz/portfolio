/**
 * Script exécuté dans <head> avant l'affichage : applique le thème choisi
 * (ou celui du système) sans flash, et suit le système tant qu'aucun choix
 * n'est enregistré. Remplace la dépendance next-themes ;
 * le bouton est dans components/theme-toggle.tsx.
 */
export const themeScript = `(() => {
  const root = document.documentElement;
  const media = matchMedia('(prefers-color-scheme: dark)');
  const stored = () => { try { return localStorage.getItem('theme'); } catch { return null; } };
  const apply = (dark) => { root.classList.toggle('dark', dark); root.style.colorScheme = dark ? 'dark' : 'light'; };
  apply(stored() ? stored() === 'dark' : media.matches);
  media.addEventListener('change', (e) => { if (!stored()) apply(e.matches); });
})();`;
