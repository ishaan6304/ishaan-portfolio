import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { EASE_EDITORIAL } from '../constants/motion';

interface EditorialRevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function EditorialReveal({
  children,
  delay = 0,
  y = 24,
  className = '',
}: EditorialRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.68, delay, ease: EASE_EDITORIAL }}
    >
      {children}
    </motion.div>
  );
}

interface ChapterHeaderProps {
  number: string;
  label: string;
  title: string;
  subtitle?: string;
}

export function ChapterHeader({ number, label, title, subtitle }: ChapterHeaderProps) {
  return (
    <EditorialReveal className="section-header">
      <div className="chapter-label">
        <span>{number}</span>
        <span className="chapter-rule" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </EditorialReveal>
  );
}

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  duration?: number;
}

export function AnimatedCounter({ target, suffix = '', duration = 1100 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic for calm editorial deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {inView ? value : 0}
      {suffix}
    </span>
  );
}
