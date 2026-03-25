import { getDriverStandings } from '@/lib/api';
import { getFlag, getTeamColor } from '@/lib/utils';
import type { DriverStanding } from '@/lib/types';
import { AnimatedList, AnimatedItem } from '@/app/components/AnimatedList';

export default async function PilotosPage() {
  const standings: DriverStanding[] | null = await getDriverStandings();

  return (
    <section>
      <header>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-wider">
          Classificação de Pilotos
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
            const driverPoints = parseFloat(standing.points);
            const leaderPoints = parseFloat(standings[0].points);
            const percentage =
              leaderPoints > 0 ? (driverPoints / leaderPoints) * 100 : 0;
            const teamName = standing.Constructors[0]?.name ?? '';
            const teamColor = getTeamColor(teamName);

            const positionColor =
              position === 1
                ? 'text-f1-gold'
                : position === 2
                  ? 'text-f1-silver'
                  : position === 3
                    ? 'text-f1-bronze'
                    : 'text-f1-muted';

            return (
              <AnimatedItem key={standing.Driver.driverId}>
                <div className="bg-f1-surface border border-f1-border rounded-lg p-4 flex items-center gap-4">
                  <span
                    className={`font-display font-bold text-2xl min-w-[48px] text-center ${positionColor}`}
                  >
                    {standing.positionText}
                  </span>

                  <span
                    className="w-1 h-10 rounded-full inline-block"
                    style={{ backgroundColor: teamColor }}
                  />

                  <div className="flex flex-col">
                    <span className="text-sm leading-tight">
                      <span className="mr-1">
                        {getFlag(standing.Driver.nationality)}
                      </span>
                      <span className="text-f1-muted">
                        {standing.Driver.givenName}
                      </span>{' '}
                      <span className="font-display font-bold uppercase tracking-wide text-f1-white">
                        {standing.Driver.familyName}
                      </span>
                    </span>
                    <span className="text-sm text-f1-muted">{teamName}</span>
                  </div>

                  <div className="ml-auto text-right">
                    <span className="font-display font-bold text-2xl sm:text-3xl text-f1-white">
                      {standing.points}
                    </span>
                    <p className="font-display text-xs text-f1-muted tracking-widest">
                      PTS
                    </p>
                  </div>
                </div>

                <div className="h-1 bg-f1-surface2 rounded-full mt-3 w-full">
                  <div
                    className="h-1 rounded-full"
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
