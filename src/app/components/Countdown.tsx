'use client';

import { useEffect, useState } from 'react';

interface CountdownProps {
  targetDate: string;
  targetTime?: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Countdown({ targetDate, targetTime }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const dateStr = targetTime
      ? `${targetDate}T${targetTime}`
      : `${targetDate}T14:00:00Z`;

    const target = new Date(dateStr).getTime();

    function calculate() {
      const now = Date.now();
      const diff = target - now;

      if (diff <= 0) {
        setTimeLeft(null);
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }

    calculate();
    const interval = setInterval(calculate, 1000);
    return () => clearInterval(interval);
  }, [targetDate, targetTime]);

  if (!timeLeft) {
    return (
      <span className="font-display text-f1-muted text-lg uppercase tracking-wider">
        Corrida em andamento ou encerrada
      </span>
    );
  }

  const blocks = [
    { value: timeLeft.days, label: 'DIAS' },
    { value: timeLeft.hours, label: 'HRS' },
    { value: timeLeft.minutes, label: 'MIN' },
    { value: timeLeft.seconds, label: 'SEG' },
  ];

  return (
    <div className="flex gap-3">
      {blocks.map((block) => (
        <div key={block.label} className="flex flex-col items-center">
          <span className="font-display font-bold text-3xl sm:text-4xl text-f1-white tabular-nums leading-none">
            {String(block.value).padStart(2, '0')}
          </span>
          <span className="font-display text-[10px] text-f1-muted tracking-widest mt-1">
            {block.label}
          </span>
        </div>
      ))}
    </div>
  );
}
