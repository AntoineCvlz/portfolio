import { SocialLinks } from '@/components/social-links';
import { profile } from '@/data/profile';

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-2xl px-5 pb-10 sm:px-6">
      <div className="flex flex-col gap-4 border-t pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <SocialLinks />
      </div>
    </footer>
  );
}
