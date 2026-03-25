import { getRaces, getRaceResults } from '@/lib/api';
import { Race, RaceResult } from '@/lib/types';
import ResultsClient from './ResultsClient';

export default async function ResultadosPage() {
  const racesWithResults: Race[] = (await getRaceResults()) ?? [];

  const pastRaces = racesWithResults.filter(
    (race) => race.Results && race.Results.length > 0
  );

  const allResults: Record<string, RaceResult[]> = {};
  for (const race of pastRaces) {
    allResults[race.round] = race.Results!;
  }

  return (
    <section className="w-full max-w-5xl mx-auto px-4 py-8">
      <h1 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-wider text-f1-white">
        RESULTADOS
      </h1>
      <div className="h-[3px] w-20 bg-f1-red mt-2 mb-8" />

      {pastRaces.length === 0 ? (
        <p className="text-f1-muted text-lg">
          Nenhum resultado disponível ainda
        </p>
      ) : (
        <ResultsClient races={pastRaces} allResults={allResults} />
      )}
    </section>
  );
}
