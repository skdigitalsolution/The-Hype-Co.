import type { PrincipleId } from '../executionContent';

const drawings: Record<PrincipleId, React.ReactNode> = {
  creativity: (
    <>
      <path
        fill="var(--color-brand-peach)"
        d="M90 12 106 64 157 42 127 85 170 115 116 114 111 168 85 121 43 156 58 104 8 86 63 73 47 22 82 59Z"
      />
      <path
        fill="var(--color-brand-primary)"
        d="m95 42 9 38 34-5-28 21 16 31-30-17-25 24 8-34-30-13 37-2Z"
      />
      <circle cx="96" cy="94" r="8" fill="currentColor" />
    </>
  ),
  quality: (
    <>
      <path fill="var(--color-brand-peach)" d="M90 15 166 61 90 107 14 61Z" />
      <path fill="var(--color-brand-cream)" d="M14 61v54l76 48v-56Z" />
      <path fill="var(--color-brand-primary)" d="M166 61v54l-76 48v-56Z" />
      <path d="m52 38 77 46v55M128 38 52 84v55M14 88l76 47 76-47M52 38l76 46" />
    </>
  ),
  safety: (
    <>
      <path
        fill="var(--color-brand-peach)"
        d="M90 15c24 24 57 28 68 29v47c0 33-30 58-68 74-38-16-68-41-68-74V44c11-1 44-5 68-29Z"
      />
      <path
        fill="var(--color-brand-primary)"
        d="M90 40c15 12 32 17 45 20v32c0 20-16 37-45 51-29-14-45-31-45-51V60c13-3 30-8 45-20Z"
      />
      <path strokeWidth="5" d="m68 90 15 16 29-33" />
    </>
  ),
  'timely-delivery': (
    <>
      <path fill="var(--color-brand-peach)" d="M28 54h57v29H28zm-12 43h61v29H16z" />
      <circle cx="104" cy="90" r="60" fill="var(--color-brand-primary)" />
      <circle cx="104" cy="90" r="43" fill="var(--color-brand-cream)" />
      <path d="M104 56v8m0 52v8M70 90h8m52 0h8m-34-13v13l17 10" />
      <circle cx="104" cy="90" r="4" fill="currentColor" />
    </>
  ),
  'end-to-end': (
    <>
      <path
        stroke="var(--color-brand-peach)"
        strokeWidth="26"
        d="M27 130h49a24 24 0 0 0 0-48H65a22 22 0 0 1 0-44h73"
      />
      <path
        strokeWidth="2"
        strokeDasharray="5 6"
        d="M27 130h49a24 24 0 0 0 0-48H65a22 22 0 0 1 0-44h73"
      />
      <circle cx="27" cy="130" r="14" fill="var(--color-brand-primary)" />
      <path fill="var(--color-brand-primary)" d="M130 17l37 21-37 21Z" />
    </>
  ),
};

export function ExecutionIllustration({ id }: { id: PrincipleId }) {
  return (
    <svg
      className="execution-art"
      viewBox="0 0 180 180"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {drawings[id]}
    </svg>
  );
}
