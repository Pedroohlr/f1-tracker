'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const navItems = [
  { href: '/', label: 'Dashboard', icon: '🏠' },
  { href: '/calendario', label: 'Calendário', icon: '📅' },
  { href: '/resultados', label: 'Resultados', icon: '🏁' },
  { href: '/pilotos', label: 'Pilotos', icon: '🧑‍✈️' },
  { href: '/construtores', label: 'Construtores', icon: '🏎️' },
  { href: '/circuitos', label: 'Circuitos', icon: '🛣️' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-f1-black border-b border-f1-border h-14 flex items-center px-4 justify-between">
        <span className="font-display text-xl font-bold tracking-wider uppercase">
          F1<span className="text-f1-red">·</span>26
        </span>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-f1-white p-2"
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          )}
        </button>
      </header>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/60"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-56 bg-f1-black border-r border-f1-border
          flex flex-col transition-transform duration-300
          lg:translate-x-0 lg:z-30
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="h-16 flex items-center px-6 border-b border-f1-border">
          <Link href="/" className="font-display text-2xl font-extrabold tracking-wider uppercase">
            F1<span className="text-f1-red">·</span>26
          </Link>
        </div>

        <nav className="flex-1 py-4">
          {navItems.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`
                  flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors relative
                  ${
                    isActive
                      ? 'text-f1-white bg-f1-surface'
                      : 'text-f1-muted hover:text-f1-white hover:bg-f1-surface2'
                  }
                `}
              >
                {isActive && (
                  <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-f1-red" />
                )}
                <span className="text-base">{item.icon}</span>
                <span className="font-display uppercase tracking-wide">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="px-6 py-4 border-t border-f1-border">
          <p className="text-xs text-f1-muted font-display uppercase tracking-wider">
            Temporada 2026
          </p>
        </div>
      </aside>
    </>
  );
}
