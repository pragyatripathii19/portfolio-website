/**
 * RotatingStamp
 * Circular badge with text running around its edge and initials in the
 * centre. Spins slowly via the `.badge-rotate` class. Used on the hero photo.
 */

type Props = {
  /** Text placed around the circle; end it with a separator so it loops nicely. */
  text: string;
  /** Short label in the centre (e.g. initials). */
  center: string;
  size?: number;
};

export default function RotatingStamp({ text, center, size = 90 }: Props) {
  return (
    <div className="badge-rotate" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
        <defs>
          {/* Circle path (r=38) the text follows. */}
          <path id="stamp-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <circle cx="50" cy="50" r="49" fill="var(--color-cream)" stroke="var(--color-forest)" strokeWidth="1.5" />
        <text fill="var(--color-forest)" fontSize="8.6" fontWeight="700" letterSpacing="1.4">
          <textPath href="#stamp-circle">{text}</textPath>
        </text>
        <circle cx="50" cy="50" r="20" fill="var(--color-forest)" />
        <text x="50" y="56" textAnchor="middle" fill="var(--color-cream)" fontSize="17" fontStyle="italic" fontFamily="Georgia, serif">
          {center}
        </text>
      </svg>
    </div>
  );
}
