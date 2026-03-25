import { getRaces } from '@/lib/api';
import { SPRINT_ROUNDS, getCountryFlag, formatDate, getMonthName } from '@/lib/utils';
import type { Race } from '@/lib/types';
import { AnimatedList, AnimatedItem } from '@/app/components/AnimatedList';

export default async function CalendarioPage() {
  const races = await getRaces();

  if (!races || races.length === 0) {
    return (
      <div className="text-center py-20 text-f1-muted font-display text-lg">
        Calendário não disponível
      </div>
    );
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const nextRaceIndex = races.findIndex((race: Race) => {
    const raceDate = new Date(race.date);
    raceDate.setHours(0, 0, 0, 0);
    return raceDate >= today;
  });

  const racesByMonth = (races as Race[]).reduce<Record<string, Race[]>>((acc, race) => {
    const month = getMonthName(race.date);
    if (!acc[month]) acc[month] = [];
    acc[month].push(race);
    return acc;
  }, {});

  return (
    <div>
      <header className="mb-8">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-wider">
          CALENDÁRIO 2026
        </h1>
        <div className="h-[3px] w-20 bg-f1-red mt-2 mb-8" />
      </header>

      <AnimatedList className="space-y-10">
        {Object.entries(racesByMonth).map(([month, monthRaces]) => (
          <AnimatedItem key={month}>
            <h2 className="font-display text-lg font-bold uppercase tracking-widest text-f1-muted mb-4">
              {month}
            </h2>

            <div className="space-y-3">
              {monthRaces.map((race: Race) => {
                const raceIndex = races.indexOf(race);
                const roundNum = parseInt(race.round, 10);
                const raceDate = new Date(race.date);
                raceDate.setHours(0, 0, 0, 0);
                const isPast = raceDate < today;
                const isNext = raceIndex === nextRaceIndex;
                const isSprint = SPRINT_ROUNDS.includes(roundNum);

                return (
                  <div
                    key={race.round}
                    className={`bg-f1-surface border rounded-lg p-4 flex items-center gap-4 transition-colors ${
                      isNext ? 'border-f1-red' : 'border-f1-border'
                    } ${isPast ? 'opacity-50' : ''}`}
                  >
                    <span className="font-display font-bold text-f1-muted text-lg">
                      R{race.round.padStart(2, '0')}
                    </span>

                    <span className="text-2xl">
                      {getCountryFlag(race.Circuit.Location.country)}
                    </span>

                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="font-display font-semibold uppercase tracking-wide">
                          {race.raceName}
                        </span>
                        {isNext && (
                          <span className="bg-f1-red text-white text-xs px-2 py-0.5 rounded font-display uppercase tracking-wider">
                            PRÓXIMA
                          </span>
                        )}
                        {isSprint && (
                          <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded font-display uppercase">
                            SPRINT
                          </span>
                        )}
                      </div>
                      <span className="text-sm text-f1-muted">
                        {race.Circuit.circuitName}
                      </span>
                    </div>

                    <span className="font-display text-sm text-f1-muted ml-auto">
                      {formatDate(race.date)}
                    </span>
                  </div>
                );
              })}
            </div>
          </AnimatedItem>
        ))}
      </AnimatedList>
    </div>
  );
}
