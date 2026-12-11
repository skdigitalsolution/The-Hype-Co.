import type { SVGProps } from 'react';
import { cn } from '@/utils/cn';

export type ArrowDirection = 'up-right' | 'right' | 'down-right' | 'up' | 'down';

interface ArrowIconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  direction?: ArrowDirection;
  size?: 'sm' | 'md' | 'lg';
}

const DIRECTION_ROTATION: Record<ArrowDirection, string> = {
  'up-right': 'rotate-0',
  right: 'rotate-45',
  'down-right': 'rotate-90',
  up: '-rotate-45',
  down: 'rotate-[135deg]',
};

const SIZE_CLASS: Record<NonNullable<ArrowIconProps['size']>, string> = {
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4',
  lg: 'h-5 w-5',
};

/**
 * Functional geometric arrow primitive aligned with the design system's
 * rounded stroke-cap and 1.75px stroke weight rules.
 */
export function ArrowIcon({
  direction = 'up-right',
  size = 'md',
  className,
  ...rest
}: ArrowIconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      focusable="false"
      className={cn(
        'inline-block shrink-0 icon-stroke stroke-current transition-transform duration-200',
        SIZE_CLASS[size],
        DIRECTION_ROTATION[direction],
        className,
      )}
      {...rest}
    >
      <path d="M4.5 11.5L11.5 4.5" />
      <path d="M5.5 4.5H11.5V10.5" />
    </svg>
  );
}
