import styles from './SlidingArrow.module.css';

/** Two copies pass through the same window, keeping the label still. */
export default function SlidingArrow({ glyph }: { glyph: string }) {
  return (
    <span className={styles.window} aria-hidden data-diagonal={glyph === '↗'}>
      <span data-glyph={glyph}>{glyph}</span>
    </span>
  );
}
