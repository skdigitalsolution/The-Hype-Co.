import { useLayoutEffect, useRef, type HTMLAttributes, type ReactNode } from 'react';
import './heroHeading.css';

interface HeroCompositionProps extends HTMLAttributes<HTMLDivElement> {
  variant?: string;
}

/** Stable outer geometry owns placement; each pill's inner element remains a GSAP target. */
export function HeroComposition({
  children,
  className = '',
  variant = 'editorial',
  ...props
}: HeroCompositionProps) {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const node = root.current;
    if (!node) return;
    let active = true,
      frame = 0;
    const context = document.createElement('canvas').getContext('2d');
    const measure = () => {
      frame = 0;
      if (!active) return;
      const heading = node.querySelector<HTMLElement>('.hero-heading');
      if (!heading) return;
      const lines = [...heading.querySelectorAll<HTMLElement>('[data-hero-line]')].filter(
        (line) => line.offsetWidth > 0 && line.textContent?.trim(),
      );
      const labels = [...node.querySelectorAll<HTMLElement>('[data-hero-pill-anchor]')];
      node.dataset.heroPillCount = String(labels.length);
      const narrow = node.clientWidth < 700;
      // Logical anchors are measured without animated child transforms or viewport offsets.
      const offset = (el: HTMLElement) => {
        let x = 0,
          y = 0,
          current: HTMLElement | null = el;
        while (current && current !== node) {
          x += current.offsetLeft;
          y += current.offsetTop;
          current = current.offsetParent as HTMLElement | null;
        }
        return { x, y };
      };
      const headingOffset = offset(heading);
      const seed = [...variant].reduce((n, c) => n + c.charCodeAt(0), 0) % 5;
      labels.forEach((label, index) => {
        const count = labels.length;
        const line = lines[Math.min(index % Math.max(1, lines.length), lines.length - 1)];
        const point = line ? offset(line) : headingOffset;
        const lineHeight = line?.offsetHeight || heading.offsetHeight;
        let spanWidth = line?.offsetWidth || heading.offsetWidth;
        if (line && context) {
          const styles = getComputedStyle(line);
          const left = parseFloat(styles.paddingLeft) || 0,
            right = parseFloat(styles.paddingRight) || 0;
          const available = spanWidth - left - right;
          context.font = `${styles.fontWeight} ${styles.fontSize} ${styles.fontFamily}`;
          const content = line.textContent || '';
          const text = styles.textTransform === 'uppercase' ? content.toLocaleUpperCase() : content;
          const tracking = parseFloat(styles.letterSpacing) || 0;
          const ink = Math.min(
            available,
            context.measureText(text).width + Math.max(0, text.length - 1) * tracking,
          );
          point.x +=
            left +
            (styles.textAlign === 'right'
              ? available - ink
              : styles.textAlign === 'center'
                ? (available - ink) / 2
                : 0);
          spanWidth = ink;
        }
        const fractions =
          count === 4 ? [0.77, 0.2, 0.36, 0.8] : count === 3 ? [0.71, 0.25, 0.74] : [0.69, 0.27];
        const fraction = fractions[index % fractions.length] + (seed - 2) * 0.025;
        const extra = index >= lines.length && lines.length > 0;
        const heightFraction = count === 1 ? 0.96 : count === 4 && index === 3 ? 0.5 : extra ? 0.18 : 0.82;
        const y = point.y + lineHeight * heightFraction - label.offsetHeight * 0.25;
        const safety = label.offsetHeight * 0.22 + 2;
        const x = Math.max(
          safety,
          Math.min(
            node.clientWidth - label.offsetWidth - safety,
            point.x + spanWidth * fraction - label.offsetWidth / 2,
          ),
        );
        label.style.setProperty('--hero-x', `${x}px`);
        label.style.setProperty('--hero-y', `${Math.max(0, y)}px`);
        label.style.setProperty(
          '--hero-angle',
          `${(index % 2 ? -1 : 1) * (narrow ? 5 : 7) + (seed - 2)}deg`,
        );
      });
      node.dataset.heroReady = 'true';
    };
    const schedule = () => {
      if (active && !frame) frame = requestAnimationFrame(measure);
    };
    const resize = new ResizeObserver(schedule);
    resize.observe(node);
    node.querySelectorAll<HTMLElement>('[data-hero-pill-anchor]').forEach((e) => resize.observe(e));
    const mutation = new MutationObserver(schedule);
    mutation.observe(node, { childList: true, subtree: true });
    document.fonts.addEventListener('loadingdone', schedule);
    window.addEventListener('resize', schedule);
    void document.fonts.ready.then(schedule);
    schedule();
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
      mutation.disconnect();
      document.fonts.removeEventListener('loadingdone', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [variant]);
  return (
    <div
      {...props}
      ref={root}
      data-hero-variant={variant}
      className={`hero-composition ${className}`}
    >
      {children}
    </div>
  );
}

type HeroHeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  as?: 'h1' | 'h2';
  ref?: React.Ref<HTMLHeadingElement>;
};
export function HeroHeading({ as: Tag = 'h1', className = '', ...props }: HeroHeadingProps) {
  return <Tag {...props} className={`hero-heading ${className}`} />;
}

export function FloatingPill({
  children,
  className = '',
  anchorClassName = '',
  tone = 'black',
  ...props
}: HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
  anchorClassName?: string;
  tone?: 'black' | 'orange';
}) {
  return (
    <span className={`hero-pill-anchor ${anchorClassName}`} data-hero-pill-anchor>
      <span {...props} data-hero-tone={tone} className={`hero-pill ${className}`}>
        {children}
      </span>
    </span>
  );
}
