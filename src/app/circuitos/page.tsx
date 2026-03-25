import { getCircuits } from '@/lib/api';
import { getCountryFlag } from '@/lib/utils';
import { Circuit } from '@/lib/types';
import { AnimatedList, AnimatedItem } from '@/app/components/AnimatedList';

export default async function CircuitosPage() {
  const circuits: Circuit[] = await getCircuits();

  return (
    <section>
      <header>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-wider">
          CIRCUITOS
        </h1>
        <div className="h-[3px] w-20 bg-f1-red mt-2 mb-8" />
      </header>

      {circuits.length === 0 ? (
        <p className="text-center text-f1-muted">Circuitos não disponíveis.</p>
      ) : (
        <AnimatedList className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {circuits.map((circuit) => (
            <AnimatedItem key={circuit.circuitId}>
              <div className="bg-f1-surface border border-f1-border rounded-lg p-5 hover:border-f1-red/50 transition-colors group">
                <span className="text-3xl mb-3 inline-block">
                  {getCountryFlag(circuit.Location.country)}
                </span>
                <h2 className="font-display font-bold text-lg uppercase tracking-wide text-f1-white group-hover:text-f1-red transition-colors">
                  {circuit.circuitName}
                </h2>
                <p className="text-sm text-f1-muted mt-1">
                  {circuit.Location.locality}, {circuit.Location.country}
                </p>
                <p className="text-xs text-f1-muted mt-2 font-mono">
                  Lat: {circuit.Location.lat}, Long: {circuit.Location.long}
                </p>
                <a
                  href={circuit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-f1-red hover:text-f1-red-dark transition-colors mt-3 inline-block font-display uppercase tracking-wider"
                >
                  Ver na Wikipedia →
                </a>
              </div>
            </AnimatedItem>
          ))}
        </AnimatedList>
      )}
    </section>
  );
}
