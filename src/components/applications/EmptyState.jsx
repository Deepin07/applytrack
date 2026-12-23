// Shown in place of the list. `children` holds the buttons.
export default function EmptyState({ title, message, children }) {
  return (
    <div className="rounded-3xl border border-paper bg-paper/70 px-6 py-12 text-center">
      <h3 className="text-xl font-medium tracking-tight">{title}</h3>
      <p className="mx-auto mt-2 max-w-sm">{message}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>
    </div>
  );
}
