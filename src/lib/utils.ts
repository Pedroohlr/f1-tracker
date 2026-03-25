export const SPRINT_ROUNDS = [2, 4, 5, 9, 12, 16];

export const teamColors: Record<string, string> = {
  'Red Bull': '#1E3A6E',
  'McLaren': '#FF8000',
  'Ferrari': '#DC0000',
  'Mercedes': '#00D2BE',
  'Aston Martin': '#006F62',
  'Alpine': '#0093CC',
  'Williams': '#005AFF',
  'Haas': '#B6BABD',
  'Sauber': '#52E252',
  'RB': '#1434CB',
  'Cadillac': '#FFFFFF',
};

export function getTeamColor(constructorName: string): string {
  for (const [key, color] of Object.entries(teamColors)) {
    if (constructorName.toLowerCase().includes(key.toLowerCase())) {
      return color;
    }
  }
  return '#888888';
}

// Country code to flag emoji mapping
const countryFlags: Record<string, string> = {
  'Australia': '🇦🇺',
  'Austrian': '🇦🇹',
  'Austria': '🇦🇹',
  'Bahrain': '🇧🇭',
  'Belgian': '🇧🇪',
  'Belgium': '🇧🇪',
  'Brazil': '🇧🇷',
  'Brazilian': '🇧🇷',
  'British': '🇬🇧',
  'UK': '🇬🇧',
  'Canada': '🇨🇦',
  'Canadian': '🇨🇦',
  'China': '🇨🇳',
  'Chinese': '🇨🇳',
  'Dutch': '🇳🇱',
  'Netherlands': '🇳🇱',
  'Finnish': '🇫🇮',
  'France': '🇫🇷',
  'French': '🇫🇷',
  'German': '🇩🇪',
  'Germany': '🇩🇪',
  'Hungarian': '🇭🇺',
  'Hungary': '🇭🇺',
  'Italian': '🇮🇹',
  'Italy': '🇮🇹',
  'Japan': '🇯🇵',
  'Japanese': '🇯🇵',
  'Mexican': '🇲🇽',
  'Mexico': '🇲🇽',
  'Monegasque': '🇲🇨',
  'Monaco': '🇲🇨',
  'New Zealander': '🇳🇿',
  'Qatar': '🇶🇦',
  'Saudi Arabia': '🇸🇦',
  'Singapore': '🇸🇬',
  'Spain': '🇪🇸',
  'Spanish': '🇪🇸',
  'Thai': '🇹🇭',
  'Thailand': '🇹🇭',
  'UAE': '🇦🇪',
  'USA': '🇺🇸',
  'American': '🇺🇸',
  'United States': '🇺🇸',
  'Argentina': '🇦🇷',
  'Argentine': '🇦🇷',
  'Azerbaijan': '🇦🇿',
  'Denmark': '🇩🇰',
  'Danish': '🇩🇰',
  'Portugal': '🇵🇹',
  'Swiss': '🇨🇭',
  'Switzerland': '🇨🇭',
  'Sweden': '🇸🇪',
  'Swedish': '🇸🇪',
  'Poland': '🇵🇱',
  'Polish': '🇵🇱',
  'South Africa': '🇿🇦',
  'South African': '🇿🇦',
  'India': '🇮🇳',
  'Indian': '🇮🇳',
  'Turkey': '🇹🇷',
  'Turkish': '🇹🇷',
  'Russia': '🇷🇺',
  'Russian': '🇷🇺',
  'Israel': '🇮🇱',
  'Israeli': '🇮🇱',
  'Colombia': '🇨🇴',
  'Colombian': '🇨🇴',
  'Venezuela': '🇻🇪',
  'Venezuelan': '🇻🇪',
  'Chile': '🇨🇱',
  'Chilean': '🇨🇱',
};

export function getFlag(nationality: string): string {
  return countryFlags[nationality] ?? '🏁';
}

export function getCountryFlag(country: string): string {
  return countryFlags[country] ?? '🏁';
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
  });
}

export function formatFullDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

export function getMonthName(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return date
    .toLocaleDateString('pt-BR', { month: 'long' })
    .toUpperCase();
}
