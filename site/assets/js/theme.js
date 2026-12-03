// Thème clair / sombre, intégré dans <head> de chaque page (aucun fichier JS à télécharger).
// Appliqué avant l'affichage (pas de flash), suit le système tant qu'aucun choix n'est
// enregistré, et gère le bouton [data-theme-toggle].
(() => {
  const root = document.documentElement;
  const media = matchMedia('(prefers-color-scheme: dark)');
  const stored = () => {
    try {
      return localStorage.getItem('theme');
    } catch {
      return null;
    }
  };
  const apply = (dark) => {
    root.classList.toggle('dark', dark);
    root.style.colorScheme = dark ? 'dark' : 'light';
  };

  apply(stored() ? stored() === 'dark' : media.matches);
  media.addEventListener('change', (event) => stored() || apply(event.matches));

  addEventListener('click', (event) => {
    if (!(event.target instanceof Element) || !event.target.closest('[data-theme-toggle]')) return;
    const dark = !root.classList.contains('dark');
    apply(dark);
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      // Stockage indisponible (navigation privée) : le choix vaut pour la page en cours.
    }
  });
})();
