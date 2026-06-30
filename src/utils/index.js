import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Merge Tailwind classes safely */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/** Format number with + suffix */
export function formatStat(value, suffix = '+') {
  return `${value}${suffix}`;
}

/** Clamp a number between min and max */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/** Map a value from one range to another */
export function mapRange(
value,
inMin,
inMax,
outMin,
outMax)
{
  return (value - inMin) / (inMax - inMin) * (outMax - outMin) + outMin;
}

/** Lerp (linear interpolation) */
export function lerp(start, end, t) {
  return start + (end - start) * t;
}

/** Check if device prefers reduced motion */
export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Check if device is touch-based */
export function isTouchDevice() {
  if (typeof window === 'undefined') return false;
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}

/** Debounce function */
export function debounce(
fn,
delay)
{
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}