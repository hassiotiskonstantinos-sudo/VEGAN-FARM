export default function LogoMark({ className = "h-12 w-auto", variant = "color" }: { className?: string; variant?: "color" | "light" }) {
  const body = variant === "light" ? "#ffffff" : "#17803d";
  const face = variant === "light" ? "#14532d" : "#ffffff";
  return (
    <svg viewBox="95 40 500 520" className={className} aria-hidden="true">
      <path
        fill={body}
        d="M135 58 L270 152 L320 215 C340 180 360 165 385 165 C440 130 520 150 560 230 C580 290 560 330 520 360 L320 540 L130 340 C100 300 103 270 108 250 L125 70 Q127 55 135 58 Z"
      />
      <path fill="#f0821e" d="M375 182 Q430 125 490 130 Q560 140 580 240 Q580 320 540 385 Q520 330 480 270 Q430 215 375 182 Z" />
      <circle cx="240" cy="317" r="25" fill={face} />
      <circle cx="400" cy="317" r="25" fill={face} />
      <path fill={face} d="M290 375 L350 375 Q358 375 354 382 L326 418 Q320 425 314 418 L286 382 Q282 375 290 375 Z" />
    </svg>
  );
}
