export function ResultsSkeleton() {
  return (
    <ul
      aria-hidden
      className="mt-14 grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6"
    >
      {Array.from({ length: 8 }, (_, i) => (
        <li key={i} className="animate-pulse space-y-3">
          <div className="bg-surface rounded-card aspect-square" />
          <div className="bg-surface h-3 w-1/3 rounded-full" />
          <div className="bg-surface h-4 w-2/3 rounded-full" />
        </li>
      ))}
    </ul>
  );
}
