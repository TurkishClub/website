import { useLocale, useTranslations } from 'next-intl';
import RotatingWord from './RotatingWord';
import { Pill } from './Pill';
import PhotoScatter from './PhotoScatter';

/** Home page hero. */
export default function Hero() {
  const t = useTranslations('HomePage.hero');
  const words = useTranslations('HomeLists').raw('heroWords') as string[];
  const name = t('name');
  // Words between the club name and the rotating phrase (empty in Turkish).
  const lead = t('lead');
  const after = t('after');
  // The club name stays on one line, so the type scales with the viewport.
  // Its width in em per locale (German is longest), plus a little room for scrollbars.
  const nameEms = useLocale() === 'de' ? 16.4 : 13.8;

  return (
    <section className="relative overflow-hidden bg-maroon-950 text-white">
      <PhotoScatter />
      {/* A soft pool of table colour behind the title keeps it legible where photos reach in. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_30%_at_50%_50%,rgba(58,18,20,0.92),rgba(58,18,20,0.55)_60%,transparent_100%)]"
      />
      <div className="pointer-events-none relative mx-auto flex min-h-[82svh] max-w-[90rem] flex-col items-center justify-center gap-10 px-4 py-44 text-center md:min-h-[100svh] md:gap-12 md:px-6 md:py-72 [&_a]:pointer-events-auto">
        {/* Club name on its own line, the rest below; `after` carries its own leading space or punctuation. */}
        <h1
          className="font-serif font-normal leading-[1.04] tracking-[-0.025em] [text-shadow:0_2px_18px_rgba(30,8,10,0.85)]"
          style={{ fontSize: `min(5.25rem, calc((100vw - 3rem) / ${nameEms}))` }}
        >
          <span className="sr-only">
            {name} {lead && `${lead} `}{words.join(', ')}{after}
          </span>
          <span aria-hidden>
            <span className="block whitespace-nowrap">{name}</span>
            {lead && `${lead} `}
            <span className="italic">
              <RotatingWord words={words} />
            </span>
            {after}
          </span>
        </h1>

        <div className="flex flex-wrap justify-center gap-3">
          <Pill href="https://lu.ma/user/turkishclub" external variant="light">
            {t('ctaEvent')}
          </Pill>
          <Pill href="https://www.instagram.com/turkishclub.munich/" external variant="onDark" arrow="↗">
            Instagram
          </Pill>
        </div>
      </div>
    </section>
  );
}
