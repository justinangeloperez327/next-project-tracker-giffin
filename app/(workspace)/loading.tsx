export default function Loading() {
  return (
    <div role="status" aria-label="Loading workspace">
      <div className="skeleton h-3 w-24 mb-3" />
      <div className="skeleton h-7 w-56 mb-8" />
      <div className="grid gap-4 sm:grid-cols-3 mb-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="skeleton h-28 rounded-xl" />
        ))}
      </div>
      <div className="skeleton h-72 rounded-xl" />
      <span className="sr-only">Loading workspace…</span>
    </div>
  );
}
