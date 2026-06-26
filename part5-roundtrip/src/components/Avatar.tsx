import { gradientFor, initials } from "@/lib/format";

export function Avatar({
  name,
  size = 44,
  ring = false,
}: {
  name: string;
  size?: number;
  ring?: boolean;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-bold text-white ${
        ring ? "ring-2 ring-white" : ""
      }`}
      style={{
        width: size,
        height: size,
        backgroundImage: gradientFor(name),
        fontSize: size * 0.36,
      }}
      aria-hidden
    >
      {initials(name)}
    </span>
  );
}

export function AvatarStack({ names, max = 4 }: { names: string[]; max?: number }) {
  const shown = names.slice(0, max);
  const extra = names.length - shown.length;
  return (
    <div className="flex items-center">
      <div className="flex -space-x-2">
        {shown.map((n, i) => (
          <Avatar key={n + i} name={n} size={28} ring />
        ))}
        {extra > 0 && (
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-stone-200 text-[0.65rem] font-bold text-stone-600 ring-2 ring-white">
            +{extra}
          </span>
        )}
      </div>
    </div>
  );
}
