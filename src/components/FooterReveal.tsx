'use client';

import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './FooterReveal.module.css';

export default function FooterReveal({ children }: { children: ReactNode }) {
  const footer = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: footer, offset: ['start end', 'end end'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-26%', '0%']);

  return (
    <footer ref={footer} className={`${styles.footer} overflow-clip bg-ink-950 text-white`}>
      <motion.div style={{ y }}>{children}</motion.div>
    </footer>
  );
}
