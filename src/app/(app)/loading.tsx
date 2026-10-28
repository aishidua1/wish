export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Loading" className="flex flex-col gap-3 pt-14">
      <div className="h-9 w-1/2 rounded-lg bg-paper-2" />
      <div className="h-20 rounded-2xl bg-paper-2" />
      <div className="h-20 rounded-2xl bg-paper-2" />
    </div>
  );
}
