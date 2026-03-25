export default function TeamColorBar({ color }: { color: string }) {
  return (
    <span
      className="inline-block w-1 h-full min-h-[20px] rounded-full mr-2 shrink-0"
      style={{ backgroundColor: color }}
    />
  );
}
