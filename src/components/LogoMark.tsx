type LogoMarkProps = {
  className?: string;
  /** "color" για λευκό φόντο, "reversed" για σκούρο πράσινο φόντο */
  variant?: "color" | "reversed";
  /** Αν δοθεί, το σύμβολο διαβάζεται από screen readers με αυτό το κείμενο */
  title?: string;
};

const GREEN = "#15803D";
const DARK_GREEN = "#14532D";
const ORANGE = "#F07F1D";

export default function LogoMark({ className, variant = "color", title }: LogoMarkProps) {
  const body = variant === "reversed" ? "#FFFFFF" : GREEN;
  const face = variant === "reversed" ? DARK_GREEN : "#FFFFFF";

  return (
    <svg
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {/* αυτί γάτας */}
      <path d="M11 24 L13 6.5 L26 16.5 Z" fill={body} stroke={body} strokeWidth={3} strokeLinejoin="round" />
      {/* καρδιά */}
      <path
        d="M32 57 C16 46 7 36 9 26 C11 17 21 13 28 18 C30 19.5 31.2 21 32 22.5 C32.8 21 34 19.5 36 18 C43 13 53 17 55 26 C57 36 48 46 32 57 Z"
        fill={body}
      />
      {/* αυτί σκύλου */}
      <path d="M37.5 18.5 C43 11.5 54 11 58 18.5 C61 24.5 60 35 55.5 40.5 C52.5 34 48.5 26.5 37.5 18.5 Z" fill={ORANGE} />
      {/* μάτια και μύτη */}
      <circle cx="23.5" cy="33" r="2.6" fill={face} />
      <circle cx="40.5" cy="33" r="2.6" fill={face} />
      <path d="M28.8 39.5 H35.2 L32 43.2 Z" fill={face} stroke={face} strokeWidth={1.6} strokeLinejoin="round" />
    </svg>
  );
}
