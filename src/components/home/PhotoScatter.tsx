import { useTranslations } from 'next-intl';
import { ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Printed photos spread across the hero like an album tipped out on a table.
 * They overlap each other and crowd the edges, leaving the middle for the title.
 * Photos are placeholders for now: swap `tone` for an <Image> when real photos exist.
 * `mobile` holds position and tilt below md (empty hides it on phones); `desktop` from md.
 */
const PHOTOS = [
  // Top row
  { mobile: '-left-[6%] -top-[3%] -rotate-[8deg]', desktop: 'md:-left-[1%] md:-top-[4%]', tone: 'linear-gradient(160deg,#c9b8a3,#7f6552)' },
  { mobile: '', desktop: 'md:left-[18%] md:-top-[9%] rotate-[5deg]', tone: 'linear-gradient(170deg,#a9b8a6,#55705c)' },
  { mobile: 'left-[34%] -top-[6%] -rotate-[3deg]', desktop: 'md:left-[38%] md:-top-[2%]', tone: 'linear-gradient(150deg,#dcc8ae,#a2764c)' },
  { mobile: '', desktop: 'md:left-[59%] md:-top-[8%] rotate-[6deg]', tone: 'linear-gradient(165deg,#8d6f78,#3a2b33)' },
  { mobile: '-right-[7%] top-[1%] -rotate-[6deg]', desktop: 'md:right-auto md:left-[80%] md:-top-[3%]', tone: 'linear-gradient(155deg,#c4b6a6,#71655b)' },
  // Sides, beside the title
  { mobile: '', desktop: 'md:-left-[6%] md:top-[34%] rotate-[9deg]', tone: 'linear-gradient(160deg,#e3cda9,#ad8052)' },
  { mobile: '', desktop: 'md:left-[91%] md:top-[38%] -rotate-[10deg]', tone: 'linear-gradient(170deg,#9eb0b8,#4f6670)' },
  // Bottom row
  { mobile: '-left-[4%] top-[71%] rotate-[6deg]', desktop: 'md:left-[4%] md:top-[64%]', tone: 'linear-gradient(165deg,#7a5c66,#2f2430)' },
  { mobile: 'left-[30%] top-[74%] -rotate-[5deg]', desktop: 'md:left-[27%] md:top-[67%]', tone: 'linear-gradient(150deg,#d6c3a5,#957252)' },
  { mobile: '', desktop: 'md:left-[54%] md:top-[68%] rotate-[4deg]', tone: 'linear-gradient(160deg,#b9a593,#6c5546)' },
  { mobile: '-right-[6%] top-[72%] -rotate-[7deg]', desktop: 'md:right-auto md:left-[78%] md:top-[64%]', tone: 'linear-gradient(155deg,#a8b39b,#5b6b4f)' }
];

export default function PhotoScatter() {
  const captions = useTranslations('HomeLists').raw('heroPhotos') as string[];

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {PHOTOS.map((photo, i) => (
        <figure
          key={i}
          className={cn(
            'pointer-events-auto absolute w-[clamp(8.5rem,15.5vw,15.5rem)] bg-[#fbf8f2] p-[clamp(0.45rem,0.8vw,0.85rem)] pb-0 shadow-[0_1px_2px_rgba(0,0,0,0.3),0_16px_32px_-10px_rgba(0,0,0,0.6)]',
            // Straighten and lift slightly on hover, only where hover exists.
            'transition-transform duration-200 ease-out-strong [@media(hover:hover)_and_(pointer:fine)]:hover:z-10 [@media(hover:hover)_and_(pointer:fine)]:hover:rotate-0 [@media(hover:hover)_and_(pointer:fine)]:hover:scale-[1.03]',
            photo.mobile || 'hidden md:block',
            photo.desktop
          )}
        >
          <div className="flex aspect-square items-center justify-center" style={{ background: photo.tone }}>
            <ImageIcon className="h-1/4 w-1/4 text-white/30" strokeWidth={1.25} />
          </div>
          <figcaption className="text-balance py-[0.5em] text-center font-hand text-[clamp(0.95rem,1.5vw,1.5rem)] leading-[1.05] text-ink-700">
            {captions[i]}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
