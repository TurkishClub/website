'use client';

import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import { motion, useScroll, type MotionStyle } from 'framer-motion';
import { ImageIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import styles from './Hero.module.css';

// Caption indices refer to HomeLists.heroPhotos. Keep positions independent of the photos.
const ROWS = [
  [
    { caption: 0, x: 14, y: 9, tilt: -11, colors: ['#ffcc95', '#c67457', '#702e37'] },
    { caption: 1, x: 32, y: 0, tilt: -5, colors: ['#e5e5a5', '#86aa8a', '#295453'] },
    { caption: 2, x: 50, y: -4, tilt: 3, colors: ['#ffe5ae', '#df9d5a', '#a24834'] },
    { caption: 3, x: 68, y: 2, tilt: -4, colors: ['#e8b3be', '#986e92', '#432d50'] },
    { caption: 4, x: 86, y: 10, tilt: 10, colors: ['#fbdf9b', '#c99472', '#74504a'] }
  ],
  [
    { caption: 5, x: 9, y: 7, tilt: 7, colors: ['#ffe6ad', '#e4a95c', '#975236'] },
    { caption: 6, x: 91, y: 5, tilt: -8, colors: ['#b2e2e0', '#6499af', '#284060'] }
  ],
  [
    { caption: 7, x: 22, y: -12, tilt: 10, colors: ['#c5c6e7', '#7b80a8', '#393154'] },
    { caption: 8, x: 41, y: 0, tilt: -5, colors: ['#ffccab', '#da7880', '#8a3353'] },
    { caption: 9, x: 59, y: -2, tilt: 5, colors: ['#ffdb9c', '#cd825e', '#763133'] },
    { caption: 10, x: 78, y: -13, tilt: -10, colors: ['#f9e3a9', '#a2b183', '#405a4f'] }
  ]
];

// Offset coordinates stay local to the paper, even as the print tilts.
function tiltPrint({ currentTarget, nativeEvent, pointerType }: PointerEvent<HTMLElement>) {
  if (pointerType !== 'mouse') return;
  const x = nativeEvent.offsetX / currentTarget.clientWidth - 0.5;
  const y = nativeEvent.offsetY / currentTarget.clientHeight - 0.5;
  currentTarget.style.setProperty('--pitch', `${-y * 18}deg`);
  currentTarget.style.setProperty('--yaw', `${x * 18}deg`);
}

export default function PhotoScatter({ children }: { children: ReactNode }) {
  const captions = useTranslations('HomeLists').raw('heroPhotos') as string[];
  const album = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: album, offset: ['end end', 'end start'] });

  const rows = ROWS.map((row, i) => (
    <div key={i} className={styles.row} style={{ gridRow: i + 1 }} aria-hidden>
      {row.map(({ caption, x, y, tilt, colors: [light, mid, dark] }) => (
        <div
          key={caption}
          className={styles.slot}
          style={{
            '--x': `${x}%`,
            '--y': `${y}%`,
            '--tilt': `${tilt}deg`,
            '--delay': `${Math.abs(x - 50) * 7 + i * 70}ms`,
            '--light': light,
            '--mid': mid,
            '--dark': dark
          } as CSSProperties}
        >
          <figure className={styles.print} onPointerMove={tiltPrint}>
            {/* Replace this square with the event photo when available. */}
            <div className={styles.placeholder}>
              <ImageIcon className="size-1/5 text-white/55" strokeWidth={1.25} />
            </div>
            <figcaption className="font-hand text-ink-700">{captions[caption]}</figcaption>
          </figure>
        </div>
      ))}
    </div>
  ));

  return (
    <motion.section ref={album} className={`${styles.album} text-white`} style={{ '--scroll': scrollYProgress } as MotionStyle}>
      {rows}
      {children}
    </motion.section>
  );
}
