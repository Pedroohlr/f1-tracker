const BASE = 'https://api.jolpi.ca/ergast/f1';

export async function getRaces(season = '2026') {
  const res = await fetch(`${BASE}/${season}/races.json?limit=100`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data?.MRData?.RaceTable?.Races ?? [];
}

export async function getDriverStandings(season = '2026') {
  const res = await fetch(`${BASE}/${season}/driverStandings.json`, {
    next: { revalidate: 1800 },
  });
  if (!res.ok) return null;
  const data = await res.json();
  return (
    data?.MRData?.StandingsTable?.StandingsLists?.[0]?.DriverStandings ?? []
  );
}

export async function getConstructorStandings(season = '2026') {
  const res = await fetch(`${BASE}/${season}/constructorStandings.json`, {
    next: { revalidate: 1800 },
  });
  if (!res.ok) return null;
  const data = await res.json();
  return (
    data?.MRData?.StandingsTable?.StandingsLists?.[0]?.ConstructorStandings ??
    []
  );
}

export async function getRaceResults(season = '2026', round?: string) {
  const endpoint = round
    ? `${BASE}/${season}/${round}/results.json`
    : `${BASE}/${season}/results.json?limit=500`;
  const res = await fetch(endpoint, { next: { revalidate: 1800 } });
  if (!res.ok) return null;
  const data = await res.json();
  return data?.MRData?.RaceTable?.Races ?? [];
}

export async function getCircuits(season = '2026') {
  const res = await fetch(`${BASE}/${season}/circuits.json?limit=100`, {
    next: { revalidate: 86400 },
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data?.MRData?.CircuitTable?.Circuits ?? [];
}
