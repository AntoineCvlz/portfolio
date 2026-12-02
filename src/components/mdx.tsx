import { MDXRemote } from 'next-mdx-remote/rsc';

/** Rendu serveur d'un contenu MDX avec la typographie du site. */
export function Mdx({ source }: { source: string }) {
  return (
    <div className="prose-portfolio">
      <MDXRemote source={source} />
    </div>
  );
}
