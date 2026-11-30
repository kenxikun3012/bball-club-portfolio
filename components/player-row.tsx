import { MemberPhoto, Photo } from "@/components/photo";
import { splitNickname, type RosterPlayer } from "@/lib/content";

interface PlayerProps {
  player: RosterPlayer;
  /** Optional filter-specific line, e.g. "12 sessions this month". */
  highlight?: string;
}

/**
 * The text under a player's photo (or beside the number in the compact list).
 * One fixed order at every width: name, nickname, role, then the details.
 */
function PlayerCaption({
  player,
  highlight,
  showNumber = false,
}: PlayerProps & { showNumber?: boolean }) {
  const { name, nickname } = splitNickname(player.name);
  return (
    <>
      <h3 className="break-words type-h4">{name}</h3>
      {nickname ? (
        <p className="font-display italic type-body text-accent">“{nickname}”</p>
      ) : null}
      <p className="mt-2 type-label text-secondary-ink">{player.role}</p>
      <p className="mt-2 type-label text-muted">
        {showNumber ? <span className="text-ink">#{player.number} · </span> : null}
        {player.position} · {player.year}
      </p>
      <p className="mt-2 type-small text-muted">
        {player.height} · {player.hometown}
      </p>
      {highlight ? <p className="mt-2 type-label text-secondary-ink">{highlight}</p> : null}
    </>
  );
}

/**
 * Photo card: the photo on top and every caption line underneath it. Nothing is
 * laid over the photo, so uploaded graphics (which often carry their own number
 * and text) are never covered.
 */
export function PlayerCard({ player, highlight }: PlayerProps) {
  const { name } = splitNickname(player.name);
  return (
    <article className="group">
      <div className="relative overflow-hidden rounded-sm border border-ink/10 bg-cream-200">
        {player.image ? (
          <Photo
            src={player.image}
            alt={`Portrait of ${name}`}
            sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 46vw"
            className="aspect-[4/5] w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <MemberPhoto
            name={player.name}
            showLabel={false}
            variant={player.number % 3}
            className="aspect-[4/5] w-full"
          />
        )}
      </div>
      <div className="mt-4">
        <PlayerCaption player={player} highlight={highlight} showNumber />
      </div>
    </article>
  );
}

/**
 * Compact roster entry for squads without photos: the jersey number carries
 * the row instead of an empty placeholder tile.
 */
export function PlayerRow({ player, highlight }: PlayerProps) {
  return (
    <article className="flex items-start gap-4 border-t border-ink/10 py-6">
      <p className="w-12 shrink-0 type-numeral text-accent tabular-nums">
        <span className="sr-only">Number </span>
        {player.number}
      </p>
      <div className="min-w-0 flex-1">
        <PlayerCaption player={player} highlight={highlight} />
      </div>
    </article>
  );
}
