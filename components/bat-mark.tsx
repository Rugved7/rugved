// Original bat silhouette (not the DC emblem). viewBox 200×100, symmetric.
export const BAT_PATH =
  "M100 31 L103 31 L108 10 L112 33 Q138 38 160 24 Q178 13 199 9 Q186 24 182 50 Q170 32 156 52 Q142 40 130 66 Q112 58 100 92 Q88 58 70 66 Q58 40 44 52 Q30 32 18 50 Q14 24 1 9 Q22 13 40 24 Q62 38 88 33 L92 10 L97 31 Z";

export function BatMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 200 100"
      className={className}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      <path d={BAT_PATH} />
    </svg>
  );
}
