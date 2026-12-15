'use client';

import { Fragment, useEffect, useRef, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import styles from './Explore.module.css';

type EntryItem = { title: string; description: string; items: string[]; href: string };

function Entry({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const row = ref.current;
    if (!row || !('IntersectionObserver' in window)) return;

    // Keep already-visible rows readable on reload or back navigation.
    if (row.getBoundingClientRect().top < window.innerHeight) return;
    const inset = Math.min(120, Math.round(window.innerHeight * 0.16));
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      row.dataset.reveal = 'visible';
      observer.disconnect();
    }, { rootMargin: `0px 0px -${inset}px 0px` });

    row.dataset.reveal = 'pending';
    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  return (
    <li ref={ref} className="border-b border-ink-950/30 first:border-t">
      {children}
    </li>
  );
}

/** The main things the club offers, each with a few concrete examples. */
export default function Explore() {
  const entries = useTranslations('HomeLists').raw('entry') as EntryItem[];

  return (
    <section className="bg-stone-100 text-ink-950">
      <ul className="mx-auto max-w-[90rem] px-4 pb-8 pt-16 md:px-6 md:pt-24">
        {entries.map((item) => {
          const external = item.href.startsWith('http');
          const className = 'group grid items-baseline gap-x-6 gap-y-2 py-7 md:grid-cols-12 md:py-9';
          const row = (
            <>
              <span className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] tracking-[-0.015em] transition-colors duration-200 group-hover:text-cardinal-700 md:col-span-5">
                {item.title.split(' ').map((word, i) => (
                  <Fragment key={i}>
                    {i > 0 && ' '}
                    <span className={styles.word} style={{ transitionDelay: `${i * 75}ms` }}>
                      {word}
                    </span>
                  </Fragment>
                ))}
              </span>
              <span className={`${styles.details} flex max-w-xl flex-col gap-4 md:col-span-7`}>
                <span className="text-lg leading-relaxed text-ink-700">{item.description}</span>
                {item.items.length > 0 && (
                  <span className="grid gap-x-6 text-base text-ink-950 sm:grid-cols-2">
                    {item.items.map((name) => (
                      <span key={name} className="border-t border-ink-950/15 py-2">
                        {name}
                      </span>
                    ))}
                  </span>
                )}
              </span>
            </>
          );
          return (
            <Entry key={item.href}>
              {external ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
                  {row}
                </a>
              ) : (
                <Link href={item.href} className={className}>
                  {row}
                </Link>
              )}
            </Entry>
          );
        })}
      </ul>
    </section>
  );
}
