import { useLocale, useTranslations } from 'next-intl';
import RotatingWord from './RotatingWord';
import { Pill } from './Pill';
import PhotoScatter from './PhotoScatter';
import styles from './Hero.module.css';

/** Home page hero. */
export default function Hero() {
  const t = useTranslations('HomePage.hero');
  const words = useTranslations('HomeLists').raw('heroWords') as string[];
  const name = t('name');
  // Words between the club name and the rotating phrase (empty in Turkish).
  const lead = t('lead');
  const after = t('after');
  const german = useLocale() === 'de';

  return (
    <section className={`${styles.album} text-white`}>
      <PhotoScatter />
      <div className={styles.copy}>
        <h1
          className="font-serif font-normal leading-[1.06] tracking-[-0.025em]"
          style={{ fontSize: german ? 'var(--title-de)' : 'var(--title)' }}
        >
          <span className="sr-only">
            {name} {lead && `${lead} `}{words.join(', ')}{after}
          </span>
          <span aria-hidden>
            <span className="block text-balance">{name}</span>
            {lead && `${lead} `}
            <span className="italic">
              <RotatingWord words={words} />
            </span>
            {after}
          </span>
        </h1>

        <div className="flex flex-wrap justify-center gap-3 max-sm:[&_a]:px-4">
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
