export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-3 border-f1-border border-t-f1-red rounded-full animate-spin" />
        <span className="font-display text-sm uppercase tracking-widest text-f1-muted">
          Carregando...
        </span>
      </div>
    </div>
  );
}
