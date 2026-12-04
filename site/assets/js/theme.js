// Thème clair / sombre, chargé dans <head> de chaque page.
// Appliqué avant l'affichage (pas de flash) : thème clair par défaut, sombre seulement
// si le visiteur l'a choisi avec le bouton [data-theme-toggle] (choix mémorisé).
(() => {
  const root = document.documentElement;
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

  apply(stored() === 'dark');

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
