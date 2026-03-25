import { getConstructorStandings } from '@/lib/api';
import { getFlag, getTeamColor } from '@/lib/utils';
import type { ConstructorStanding } from '@/lib/types';
import { AnimatedList, AnimatedItem } from '@/app/components/AnimatedList';

export default async function ConstrutoresPage() {
  const standings: ConstructorStanding[] | null =
    await getConstructorStandings();

  return (
    <section>
      <header>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-wider">
          Classificação de Construtores
        </h1>
        <div className="h-[3px] w-20 bg-f1-red mt-2 mb-8" />
      </header>

      {!standings || standings.length === 0 ? (
        <p className="text-f1-muted text-center">
          🏁 Classificação não disponível. A temporada ainda não iniciou.
        </p>
      ) : (
        <AnimatedList className="space-y-3">
          {standings.map((standing) => {
            const position = parseInt(standing.position, 10);
            const constructorPoints = parseFloat(standing.points);
            const leaderPoints = parseFloat(standings[0].points);
            const percentage =
              leaderPoints > 0
                ? (constructorPoints / leaderPoints) * 100
                : 0;
            const teamColor = getTeamColor(standing.Constructor.name);

            const positionColor =
              position === 1
                ? 'text-f1-gold'
                : position === 2
                  ? 'text-f1-silver'
                  : position === 3
                    ? 'text-f1-bronze'
                    : 'text-f1-muted';

            return (
              <AnimatedItem key={standing.Constructor.constructorId}>
                <div className="bg-f1-surface border border-f1-border rounded-lg p-4 sm:p-5 flex items-center gap-4">
                  <span
                    className={`font-display font-bold text-2xl min-w-[48px] text-center ${positionColor}`}
                  >
                    {standing.positionText}
                  </span>

                  <span
                    className="w-1.5 h-12 rounded-full inline-block"
                    style={{ backgroundColor: teamColor }}
                  />

                  <div className="flex flex-col">
                    <span className="font-display font-bold text-lg uppercase tracking-wide text-f1-white">
                      {standing.Constructor.name}
                    </span>
                    <span className="text-sm text-f1-muted">
                      {getFlag(standing.Constructor.nationality)}{' '}
                      {standing.Constructor.nationality}
                    </span>
                    <span className="text-xs text-f1-muted">
                      {standing.wins} vitórias
                    </span>
                  </div>

                  <div className="ml-auto flex flex-col items-end">
                    <span className="font-display font-bold text-3xl sm:text-4xl text-f1-white">
                      {standing.points}
                    </span>
                    <span className="font-display text-xs text-f1-muted tracking-widest">
                      PTS
                    </span>
                  </div>
                </div>

                <div className="h-1.5 bg-f1-surface2 rounded-full mt-3 w-full">
                  <div
                    className="h-1.5 rounded-full"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: teamColor,
                    }}
                  />
                </div>
              </AnimatedItem>
            );
          })}
        </AnimatedList>
      )}
    </section>
  );
}
