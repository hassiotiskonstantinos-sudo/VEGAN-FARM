// Original single-stroke line drawings, used as small ornaments.
type P = { className?: string };
const base = { viewBox: "0 0 80 60", fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export function Sheep({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M20 36a9 9 0 0 1 1-17 10 10 0 0 1 18-4 10 10 0 0 1 16 7 9 9 0 0 1 3 14z" />
      <path d="M55 25c5-3 11-1 12 5 1 4-2 8-6 8h-5" />
      <path d="M58 25l-4-6" />
      <circle cx="63" cy="29" r=".8" fill="currentColor" />
      <path d="M26 36v14M35 36v14M47 36v14M54 36v14" />
    </svg>
  );
}
export function Goat({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M14 22h36c4 0 7 3 8 6l5-8M14 22c-3 1-4 4-4 8" />
      <path d="M58 28c0-6 4-10 9-9l2 4-3 8c-1 3-4 5-7 4" />
      <path d="M64 19l-1-9M68 20l3-8" />
      <path d="M62 36l1 7" />
      <circle cx="65" cy="24" r=".8" fill="currentColor" />
      <path d="M16 22v28M24 22v28M42 22v28M50 22v28" />
    </svg>
  );
}
export function Pig({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M16 38c-3-10 3-20 18-20s24 4 26 12" />
      <path d="M16 38h42" />
      <path d="M60 30c5 0 9 3 9 7s-3 5-6 5h-5" />
      <path d="M52 20l6-5 2 8" />
      <circle cx="62" cy="34" r=".8" fill="currentColor" />
      <path d="M16 28c-5-3-6-8-2-9s5 4 1 5" />
      <path d="M22 38v11M32 38v11M46 38v11M54 38v11" />
    </svg>
  );
}
export function Lamb({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M22 34a7 7 0 0 1 2-13 8 8 0 0 1 14-2 8 8 0 0 1 12 6 7 7 0 0 1 2 9z" />
      <path d="M50 24c4-2 9 0 10 5 0 4-2 7-6 7h-3" />
      <path d="M52 23l-6-5M60 26l7 2" />
      <circle cx="56" cy="29" r=".8" fill="currentColor" />
      <path d="M28 34v14M36 34v14M44 34v14M50 34v14" />
    </svg>
  );
}
