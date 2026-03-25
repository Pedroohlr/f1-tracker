'use client';

import { useState } from 'react';
import { AnimatedList, AnimatedItem } from '@/app/components/AnimatedList';
import { getFlag, getTeamColor } from '@/lib/utils';
import { Race, RaceResult } from '@/lib/types';

interface ResultsClientProps {
  races: Race[];
  allResults: Record<string, RaceResult[]>;
}

export default function ResultsClient({ races, allResults }: ResultsClientProps) {
  const lastRound = races[races.length - 1]?.round ?? '';
  const [selectedRound, setSelectedRound] = useState(lastRound);

  const results = allResults[selectedRound] ?? [];

  return (
    <div>
      <select
        value={selectedRound}
        onChange={(e) => setSelectedRound(e.target.value)}
        className="bg-f1-surface2 border border-f1-border rounded px-4 py-2 text-f1-white font-display uppercase tracking-wide appearance-none cursor-pointer"
      >
        {races.map((race) => (
          <option key={race.round} value={race.round}>
            Round {race.round} - {race.raceName}
          </option>
        ))}
      </select>

      <div className="mt-6 overflow-x-auto">
        {/* Table header */}
        <div className="grid grid-cols-[3rem_1fr_1fr_8rem_3rem] sm:grid-cols-[4rem_1fr_1fr_10rem_4rem] gap-2 font-display uppercase text-xs tracking-widest text-f1-muted px-2 pb-2 border-b border-f1-border">
          <span>POS</span>
          <span>PILOTO</span>
          <span>EQUIPE</span>
          <span>TEMPO</span>
          <span className="text-right">PTS</span>
        </div>

        {/* Result rows */}
        <AnimatedList>
          {results.map((result) => {
            const pos = parseInt(result.position, 10);
            const posColor =
              pos === 1
                ? 'text-f1-gold'
                : pos === 2
                  ? 'text-f1-silver'
                  : pos === 3
                    ? 'text-f1-bronze'
                    : 'text-f1-white';

            return (
              <AnimatedItem key={result.position}>
                <div className="grid grid-cols-[3rem_1fr_1fr_8rem_3rem] sm:grid-cols-[4rem_1fr_1fr_10rem_4rem] gap-2 items-center px-2 py-3 border-b border-f1-border hover:bg-f1-surface2 transition-colors">
                  {/* Position */}
                  <span className={`font-display font-bold text-lg ${posColor}`}>
                    {result.positionText}
                  </span>

                  {/* Driver */}
                  <span className="font-semibold truncate">
                    {getFlag(result.Driver.nationality)}{' '}
                    {result.Driver.givenName} {result.Driver.familyName}
                  </span>

                  {/* Team */}
                  <span className="flex items-center gap-2 truncate">
                    <span
                      className="inline-block w-1 h-5 rounded-full shrink-0"
                      style={{ backgroundColor: getTeamColor(result.Constructor.name) }}
                    />
                    {result.Constructor.name}
                  </span>

                  {/* Time */}
                  <span className="text-f1-muted truncate">
                    {result.Time?.time ?? result.status}
                  </span>

                  {/* Points */}
                  <span className="font-display font-bold text-right">
                    {result.points}
                  </span>
                </div>
              </AnimatedItem>
            );
          })}
        </AnimatedList>
      </div>
    </div>
  );
}
