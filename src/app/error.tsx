'use client';

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="flex flex-col items-center gap-4 text-center">
        <span className="text-4xl">⚠️</span>
        <h2 className="font-display text-xl font-bold uppercase tracking-wider text-f1-white">
          Algo deu errado
        </h2>
        <p className="text-f1-muted text-sm max-w-md">
          Não foi possível carregar os dados. Verifique sua conexão e tente novamente.
        </p>
        <button
          onClick={reset}
          className="mt-2 px-6 py-2 bg-f1-red text-white font-display uppercase text-sm tracking-wider rounded hover:bg-f1-red-dark transition-colors"
        >
          Tentar novamente
        </button>
      </div>
    </div>
  );
}
