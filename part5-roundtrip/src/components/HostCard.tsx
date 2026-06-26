import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import type { Host } from "@/lib/types";
import { Avatar } from "./Avatar";
import { RatingStars } from "./RatingStars";
import { VerifiedBadge } from "./Badge";

export function HostCard({ host }: { host: Host }) {
  return (
    <Link
      href={`/hosts/${host.id}`}
      className="card group flex flex-col gap-4 p-5 transition hover:border-flame-300"
    >
      <div className="flex items-start gap-3">
        <Avatar name={host.name} size={52} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-base font-bold text-ink">
              {host.name}
            </h3>
            {host.verified && <VerifiedBadge label={false} />}
          </div>
          <p className="mt-0.5 line-clamp-1 text-sm text-muted">{host.title}</p>
        </div>
      </div>

      <p className="line-clamp-2 text-sm leading-relaxed text-muted">
        {host.bio}
      </p>

      <div className="mt-auto flex items-center justify-between border-t border-line pt-3 text-sm">
        <RatingStars value={host.rating} size={14} showValue />
        <span className="flex items-center gap-1.5 font-medium text-muted">
          <CalendarCheck size={14} className="text-flame-500" />
          {host.hostedCount}회 개최
        </span>
      </div>
    </Link>
  );
}
