export default function FarmLogoMark({ className = "h-14 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 100" className={className} aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <path fill="#17803d" d="M10 50 L45 20 L80 50 V88 Q80 94 74 94 H16 Q10 94 10 88 Z"/><path fill="#f0821e" d="M45 79 C29 67 27 57 35 53 C40 51 45 54 45 57 C45 54 50 51 55 53 C63 57 61 67 45 79 Z"/><rect x="117" y="62" width="9" height="32" rx="2" fill="#8a5a2b"/><circle cx="122" cy="40" r="22" fill="#22a350"/><circle cx="105" cy="56" r="14" fill="#17803d"/><circle cx="139" cy="56" r="14" fill="#17803d"/><circle cx="122" cy="52" r="14" fill="#22a350"/>
    </svg>
  );
}
