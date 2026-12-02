import Link from 'next/link';

export default function NotFound() {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">Page introuvable</h1>
      <p className="mt-3 text-muted-foreground">
        Cette page n’existe pas ou a été déplacée.{' '}
        <Link href="/" className="link text-foreground">
          Retour à l’accueil
        </Link>
        .
      </p>
    </>
  );
}
