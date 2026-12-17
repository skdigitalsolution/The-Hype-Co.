import { useLayoutEffect, useRef, type HTMLAttributes, type ReactNode } from 'react';
import './heroHeading.css';

export interface PillPlacement {
  line?: number;
  x?: number;
  y?: number;
  angle?: number;
  mobileLine?: number;
  mobileX?: number;
  mobileY?: number;
  mobileAngle?: number;
}

interface HeroCompositionProps extends HTMLAttributes<HTMLDivElement> {
  variant?: string;
}

function getDefaultPlacements(count: number): readonly PillPlacement[] {
  if (count === 1) {
    return [
      { line: 0, x: 0.72, y: 0.86, angle: -5, mobileX: 0.65, mobileY: 0.88, mobileAngle: -4 },
    ];
  }
  if (count === 2) {
    return [
      {
        line: 0,
        x: 0.68,
        y: 0.78,
        angle: 6,
        mobileLine: 0,
        mobileX: 0.68,
        mobileY: 0.78,
        mobileAngle: 5,
      },
      {
        line: 1,
        x: 0.3,
        y: 0.84,
        angle: -6,
        mobileLine: 1,
        mobileX: 0.3,
        mobileY: 0.84,
        mobileAngle: -5,
      },
    ];
  }
  if (count === 3) {
    return [
      {
        line: 0,
        x: 0.24,
        y: 0.78,
        angle: -6,
        mobileLine: 0,
        mobileX: 0.24,
        mobileY: 0.78,
        mobileAngle: -5,
      },
      {
        line: 0,
        x: 0.74,
        y: 0.18,
        angle: 6,
        mobileLine: 0,
        mobileX: 0.74,
        mobileY: 0.18,
        mobileAngle: 5,
      },
      {
        line: 1,
        x: 0.52,
        y: 0.84,
        angle: -5,
        mobileLine: 1,
        mobileX: 0.5,
        mobileY: 0.84,
        mobileAngle: -5,
      },
    ];
  }
  return [
    {
      line: 0,
      x: 0.22,
      y: 0.18,
      angle: -6,
      mobileLine: 0,
      mobileX: 0.24,
      mobileY: 0.16,
      mobileAngle: -5,
    },
    {
      line: 0,
      x: 0.76,
      y: 0.78,
      angle: 5,
      mobileLine: 0,
      mobileX: 0.74,
      mobileY: 0.78,
      mobileAngle: 5,
    },
    {
      line: 1,
      x: 0.24,
      y: 0.84,
      angle: -5,
      mobileLine: 1,
      mobileX: 0.24,
      mobileY: 0.84,
      mobileAngle: -5,
    },
    {
      line: 1,
      x: 0.76,
      y: 0.2,
      angle: 6,
      mobileLine: 1,
      mobileX: 0.74,
      mobileY: 0.18,
      mobileAngle: 5,
    },
  ];
}

function parsePlacement(raw: string | undefined): PillPlacement | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as PillPlacement;
  } catch {
    return null;
  }
}

/**
 * Stable outer geometry owns responsive pill coordinates and collision avoidance;
 * each pill's inner span stays independent for GSAP scale/opacity entrance reveals.
 */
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
    let active = true;
    let frame = 0;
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

      const offset = (el: HTMLElement) => {
        let x = 0;
        let y = 0;
        let current: HTMLElement | null = el;
        while (current && current !== node) {
          x += current.offsetLeft;
          y += current.offsetTop;
          current = current.offsetParent as HTMLElement | null;
        }
        return { x, y };
      };

      const headingOffset = offset(heading);
      const presets = getDefaultPlacements(labels.length);
      const placedBoxes: Array<{ left: number; top: number; right: number; bottom: number }> = [];

      labels.forEach((label, index) => {
        const custom = parsePlacement(label.dataset.heroPlacement);
        const fallback = presets[index % presets.length];

        const rawLine = narrow
          ? (custom?.mobileLine ?? custom?.line ?? fallback.mobileLine ?? fallback.line ?? 0)
          : (custom?.line ?? fallback.line ?? 0);
        const lineIndex = lines.length > 0 ? Math.min(Math.max(0, rawLine), lines.length - 1) : 0;
        const line = lines[lineIndex];

        const point = line ? offset(line) : { ...headingOffset };
        const lineHeight = line?.offsetHeight || heading.offsetHeight;
        let spanWidth = line?.offsetWidth || heading.offsetWidth;

        if (line && context) {
          const styles = getComputedStyle(line);
          const padL = parseFloat(styles.paddingLeft) || 0;
          const padR = parseFloat(styles.paddingRight) || 0;
          const available = Math.max(1, spanWidth - padL - padR);
          context.font = `${styles.fontWeight} ${styles.fontSize} ${styles.fontFamily}`;
          const rawText = line.textContent || '';
          const text = styles.textTransform === 'uppercase' ? rawText.toLocaleUpperCase() : rawText;
          const tracking = parseFloat(styles.letterSpacing) || 0;
          const measuredWidth =
            context.measureText(text).width + Math.max(0, text.length - 1) * tracking;
          const fontPx = parseFloat(styles.fontSize) || 48;
          const wrappedRows = Math.max(1, Math.round(lineHeight / Math.max(1, fontPx * 1.05)));
          const effectiveLineWidth =
            wrappedRows > 1 ? Math.min(available, measuredWidth * 0.68) : measuredWidth;
          const ink = Math.min(
            available,
            Math.max(effectiveLineWidth, Math.min(available, available * 0.42)),
          );

          point.x +=
            padL +
            (styles.textAlign === 'right'
              ? available - ink
              : styles.textAlign === 'center'
                ? (available - ink) / 2
                : 0);
          spanWidth = ink;
        }

        const targetX = narrow
          ? (custom?.mobileX ?? custom?.x ?? fallback.mobileX ?? fallback.x ?? 0.5)
          : (custom?.x ?? fallback.x ?? 0.5);
        const targetY = narrow
          ? (custom?.mobileY ?? custom?.y ?? fallback.mobileY ?? fallback.y ?? 0.8)
          : (custom?.y ?? fallback.y ?? 0.8);
        const rawAngle = narrow
          ? (custom?.mobileAngle ?? custom?.angle ?? fallback.mobileAngle ?? fallback.angle ?? -5)
          : (custom?.angle ?? fallback.angle ?? -6);

        const pillW = label.offsetWidth;
        const pillH = label.offsetHeight;
        const safety = Math.max(4, Math.ceil(pillH * 0.2));
        const maxLeft = Math.max(safety, node.clientWidth - pillW - safety);

        let x = Math.max(safety, Math.min(maxLeft, point.x + spanWidth * targetX - pillW / 2));
        let y = Math.max(2, point.y + lineHeight * targetY - pillH * 0.28);

        // Pairwise bounding-box collision resolution across rendered pills
        const gapX = 10;
        const gapY = 8;
        const overlaps = (lx: number, ly: number) =>
          placedBoxes.some(
            (b) =>
              lx < b.right + gapX &&
              lx + pillW > b.left - gapX &&
              ly < b.bottom + gapY &&
              ly + pillH > b.top - gapY,
          );

        if (overlaps(x, y)) {
          const candidates: Array<[number, number]> = [
            [Math.min(maxLeft, x + pillW * 0.72 + gapX), y],
            [Math.max(safety, x - pillW * 0.72 - gapX), y],
            [x, y + pillH + gapY],
            [x, Math.max(2, y - pillH - gapY)],
            [
              Math.max(
                safety,
                Math.min(maxLeft, point.x + spanWidth * (targetX > 0.5 ? 0.18 : 0.82) - pillW / 2),
              ),
              y,
            ],
          ];
          const free = candidates.find(([cx, cy]) => !overlaps(cx, cy));
          if (free) {
            [x, y] = free;
          } else {
            y = Math.max(y, ...placedBoxes.map((b) => b.bottom + gapY));
          }
        }

        placedBoxes.push({ left: x, top: y, right: x + pillW, bottom: y + pillH });

        label.style.setProperty('--hero-x', `${Math.round(x)}px`);
        label.style.setProperty('--hero-y', `${Math.round(y)}px`);
        label.style.setProperty('--hero-angle', `${rawAngle}deg`);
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
  placement,
  ...props
}: HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
  anchorClassName?: string;
  tone?: 'black' | 'orange';
  placement?: PillPlacement;
}) {
  return (
    <span
      className={`hero-pill-anchor ${anchorClassName}`}
      data-hero-pill-anchor
      data-hero-placement={placement ? JSON.stringify(placement) : undefined}
    >
      <span {...props} data-hero-tone={tone} className={`hero-pill ${className}`}>
        {children}
      </span>
    </span>
  );
}
