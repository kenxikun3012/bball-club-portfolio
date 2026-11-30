import { Photo } from "@/components/photo";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { RosterBoard } from "@/components/roster-board";
import type { RosterGroup, StaffMember } from "@/lib/content";

export function Roster({
  rosters,
  staff,
  currentSeason,
}: {
  rosters: RosterGroup[];
  staff: StaffMember[];
  currentSeason: string;
}) {
  const playerCount = rosters.reduce((sum, roster) => sum + roster.players.length, 0);

  return (
    <section
      id="team"
      aria-labelledby="team-title"
      className="scroll-mt-20 border-b border-secondary/40 py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <Reveal>
          <SectionHeading
            id="team-title"
            title={<>{playerCount} players, one standard.</>}
            intro={
              <>
                Meet the{" "}
                <span className="text-secondary-ink">featured players</span> first, then
                switch squads or filter the rest of the roster.
              </>
            }
          />
        </Reveal>

        <RosterBoard rosters={rosters} currentSeason={currentSeason} />

        {staff.length > 0 ? (
        <Reveal>
          <div className="mt-24 border-t border-secondary/40 pt-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h3 className="type-h3">The bench</h3>
              <p className="type-label text-muted">Coaches, staff &amp; volunteers</p>
            </div>
            <dl className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {staff.map((member) => (
                <div key={member.name} className="border-t border-secondary/40 pt-4">
                  {/* A <dl> group may only hold <dt>/<dd>, so the photo lives inside the <dt>. */}
                  <dt>
                    {member.image ? (
                      <Photo
                        src={member.image}
                        alt={`Portrait of ${member.name}`}
                        sizes="(min-width: 1024px) 20vw, (min-width: 640px) 45vw, 90vw"
                        className="mb-4 aspect-[4/5] w-full rounded-sm border border-ink/10"
                      />
                    ) : null}
                    <span className="block type-h4">{member.name}</span>
                  </dt>
                  <dd className="mt-2 type-label text-secondary-ink">{member.role}</dd>
                  <dd className="mt-2 type-small text-ink-soft">{member.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
        ) : null}
      </div>
    </section>
  );
}
