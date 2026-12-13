import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

type EntryItem = { title: string; description: string; items: string[]; href: string };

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
                {item.title}
              </span>
              <span className="flex max-w-xl flex-col gap-4 md:col-span-7">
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
            <li key={item.href} className="border-b border-ink-950/30 first:border-t">
              {external ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
                  {row}
                </a>
              ) : (
                <Link href={item.href} className={className}>
                  {row}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
