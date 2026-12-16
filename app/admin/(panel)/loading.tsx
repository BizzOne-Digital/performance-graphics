export default function Loading() {
  return (
    <div role="status" aria-label="Loading" className="grid animate-pulse gap-5">
      <div className="h-10 w-56 rounded-md bg-line" />
      <div className="h-32 rounded-lg bg-line/70" />
      <div className="h-64 rounded-lg bg-line/70" />
    </div>
  );
}
