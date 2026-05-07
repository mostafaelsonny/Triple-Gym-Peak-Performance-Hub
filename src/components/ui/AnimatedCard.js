import React from 'react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import styles from './AnimatedCard.module.css';

/**
 * Generic animated card container that fades/slides in on scroll.
 * Props:
 *   delay      {number}  – Animation delay in seconds
 *   direction  {string}  – 'up' | 'left' | 'right'  (default: 'up')
 *   className  {string}  – Extra CSS classes
 *   children   {node}
 */
export default function AnimatedCard({
  delay = 0,
  direction = 'up',
  className = '',
  children,
}) {
  const { ref, inView } = useScrollAnimation(0.1);

  const dirClass = {
    up: styles.fromUp,
    left: styles.fromLeft,
    right: styles.fromRight,
  }[direction] || styles.fromUp;

  return (
    <div
      ref={ref}
      className={`${styles.card} ${dirClass} ${inView ? styles.visible : ''} ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
