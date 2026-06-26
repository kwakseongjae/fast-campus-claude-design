export function RatingStars({
  value,
  size = 15,
  showValue = false,
  count,
}: {
  value: number;
  size?: number;
  showValue?: boolean;
  count?: number;
}) {
  const full = Math.round(value);
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className="inline-flex tracking-tight"
        style={{ fontSize: size, lineHeight: 1 }}
        aria-hidden
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={i < full ? "text-flame-500" : "text-[#c4ccd6]"}
          >
            ★
          </span>
        ))}
      </span>
      {showValue && (
        <span className="text-sm font-bold text-ink">
          {value.toFixed(1)}
          {typeof count === "number" && (
            <span className="ml-1 font-normal text-muted">({count})</span>
          )}
        </span>
      )}
    </span>
  );
}
