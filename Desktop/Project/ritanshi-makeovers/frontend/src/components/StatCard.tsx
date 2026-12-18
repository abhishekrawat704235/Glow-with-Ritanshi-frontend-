export default function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-1 border-l-2 border-wine-500 pl-5 py-1">
      <span className="font-display text-3xl sm:text-4xl text-ink">{value}</span>
      <span className="text-xs tracking-wide text-ink/55">{label}</span>
    </div>
  );
}
