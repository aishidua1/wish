export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Loading" className="mx-auto flex w-full max-w-xl flex-col gap-3 px-4 pt-6">
      <div className="aspect-[2/1] w-full rounded-2xl bg-paper-2" />
      <div className="h-9 w-2/3 rounded-lg bg-paper-2" />
      <div className="h-20 rounded-2xl bg-paper-2" />
    </div>
  );
}
