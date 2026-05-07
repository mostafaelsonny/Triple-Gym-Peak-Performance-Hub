import React from 'react';
import { Link } from 'react-router-dom';
import styles from './GoldButton.module.css';

/**
 * Reusable button component.
 * Props:
 *   to         {string}   – React Router path (renders <Link>)
 *   href       {string}   – External link (renders <a>)
 *   onClick    {function} – Click handler (renders <button>)
 *   variant    {string}   – 'primary' | 'outline' | 'ghost'  (default: 'primary')
 *   size       {string}   – 'sm' | 'md' | 'lg'              (default: 'md')
 *   full       {boolean}  – Full width
 *   children   {node}     – Button content
 */
export default function GoldButton({
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  full = false,
  children,
  className = '',
  ...rest
}) {
  const cls = [
    'btn',
    variant === 'primary' ? 'btn-primary' : '',
    variant === 'outline' ? 'btn-outline' : '',
    variant === 'ghost'   ? 'btn-gold-outline' : '',
    size === 'sm' ? styles.sm : '',
    size === 'lg' ? styles.lg : '',
    full ? styles.full : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>;
  return <button onClick={onClick} className={cls} {...rest}>{children}</button>;
}
