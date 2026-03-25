import { getRaces, getDriverStandings, getConstructorStandings, getRaceResults } from '@/lib/api';
import { SPRINT_ROUNDS, getTeamColor, getCountryFlag, formatDate } from '@/lib/utils';
import type { Race, DriverStanding, ConstructorStanding } from '@/lib/types';
import { AnimatedList, AnimatedItem } from '@/app/components/AnimatedList';
import Countdown from '@/app/components/Countdown';

function getMedal(position: string) {
  if (position === '1') return '🥇';
  if (position === '2') return '🥈';
  if (position === '3') return '🥉';
  return `P${position}`;
}

export default async function Home() {
  const [races, driverStandings, constructorStandings, raceResults] = await Promise.all([
    getRaces(),
    getDriverStandings(),
    getConstructorStandings(),
    getRaceResults(),
  ]);

  const now = new Date();
  const nextRace = races.find((race: Race) => new Date(race.date) >= now) ?? null;
  const driverLeader: DriverStanding | null = driverStandings[0] ?? null;
  const constructorLeader: ConstructorStanding | null = constructorStandings[0] ?? null;

  const completedRaces = raceResults
    .filter((race: Race) => race.Results && race.Results.length > 0)
    .slice(-3)
    .reverse();

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="text-center space-y-3">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-wider text-f1-white">
          FORMULA 1 <span className="text-f1-red">·</span> 2026
        </h1>
        <div className="flex justify-center">
          <div className="h-[3px] w-24 bg-f1-red" />
        </div>
      </div>

      {/* Main Grid */}
      <AnimatedList className="grid gap-6 lg:grid-cols-3">
        {/* Card 1 — Next Race */}
        <AnimatedItem>
          {nextRace ? (
            <div className="bg-f1-surface border border-f1-red rounded-lg p-6 flex flex-col gap-4 h-full">
              <h2 className="font-display text-sm uppercase tracking-wider text-f1-muted">
                Próxima Corrida
              </h2>
              <Countdown targetDate={nextRace.date} targetTime={nextRace.time} />
              <div className="space-y-1">
                <p className="text-2xl font-display font-bold text-f1-white">
                  {getCountryFlag(nextRace.Circuit.Location.country)}{' '}
                  {nextRace.raceName}
                </p>
                <p className="text-f1-muted text-sm">
                  {nextRace.Circuit.circuitName}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-f1-muted text-sm">{formatDate(nextRace.date)}</span>
                  {SPRINT_ROUNDS.includes(Number(nextRace.round)) && (
                    <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded font-display uppercase">
                      Sprint
                    </span>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-f1-surface border border-f1-border rounded-lg p-6 flex items-center justify-center h-full">
              <p className="text-f1-muted">Nenhuma corrida agendada</p>
            </div>
          )}
        </AnimatedItem>

        {/* Card 2 — Driver Leader */}
        <AnimatedItem>
          {driverLeader ? (
            <div className="bg-f1-surface border border-f1-border rounded-lg p-6 flex h-full overflow-hidden relative">
              <div
                className="absolute left-0 top-0 bottom-0 w-1 rounded-l-lg"
                style={{ backgroundColor: getTeamColor(driverLeader.Constructors[0]?.name ?? '') }}
              />
              <div className="pl-4 flex flex-col gap-2 w-full">
                <h2 className="font-display text-sm uppercase tracking-wider text-f1-muted">
                  Líder — Pilotos
                </h2>
                <p className="text-2xl font-display font-bold text-f1-white">
                  {getCountryFlag(driverLeader.Driver.nationality)}{' '}
                  {driverLeader.Driver.givenName} {driverLeader.Driver.familyName}
                </p>
                <p className="text-f1-muted text-sm">
                  {driverLeader.Constructors[0]?.name}
                </p>
                <p className="font-display text-5xl font-bold text-f1-gold mt-auto">
                  {driverLeader.points}
                  <span className="text-f1-muted text-base font-body ml-2">pts</span>
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-f1-surface border border-f1-border rounded-lg p-6 flex items-center justify-center h-full">
              <p className="text-f1-muted">Temporada ainda não iniciou</p>
            </div>
          )}
        </AnimatedItem>

        {/* Card 3 — Constructor Leader */}
        <AnimatedItem>
          {constructorLeader ? (
            <div className="bg-f1-surface border border-f1-border rounded-lg p-6 flex h-full overflow-hidden relative">
              <div
                className="absolute left-0 top-0 bottom-0 w-1 rounded-l-lg"
                style={{ backgroundColor: getTeamColor(constructorLeader.Constructor.name) }}
              />
              <div className="pl-4 flex flex-col gap-2 w-full">
                <h2 className="font-display text-sm uppercase tracking-wider text-f1-muted">
                  Líder — Construtores
                </h2>
                <p className="text-2xl font-display font-bold text-f1-white">
                  {constructorLeader.Constructor.name}
                </p>
                <p className="text-f1-muted text-sm">
                  {getCountryFlag(constructorLeader.Constructor.nationality)}
                </p>
                <p className="font-display text-5xl font-bold text-f1-gold mt-auto">
                  {constructorLeader.points}
                  <span className="text-f1-muted text-base font-body ml-2">pts</span>
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-f1-surface border border-f1-border rounded-lg p-6 flex items-center justify-center h-full">
              <p className="text-f1-muted">Temporada ainda não iniciou</p>
            </div>
          )}
        </AnimatedItem>
      </AnimatedList>

      {/* Recent Races */}
      {completedRaces.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-xl uppercase tracking-wider text-f1-white">
            Últimas Corridas
          </h2>
          <AnimatedList className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {completedRaces.map((race: Race) => (
              <AnimatedItem key={race.round}>
                <div className="bg-f1-surface border border-f1-border rounded-lg p-6 space-y-3">
                  <div>
                    <p className="font-display font-bold text-f1-white">
                      {getCountryFlag(race.Circuit.Location.country)}{' '}
                      {race.raceName}
                    </p>
                    <p className="text-f1-muted text-xs">{formatDate(race.date)}</p>
                  </div>
                  <div className="space-y-1">
                    {race.Results?.slice(0, 3).map((result) => (
                      <div
                        key={result.position}
                        className="flex items-center gap-2 text-sm text-f1-white"
                      >
                        <span>{getMedal(result.position)}</span>
                        <span className="font-display font-semibold">
                          {result.Driver.code ?? result.Driver.familyName}
                        </span>
                        <span className="text-f1-muted text-xs ml-auto">
                          {result.Driver.givenName} {result.Driver.familyName}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedList>
        </section>
      )}
    </div>
  );
}
