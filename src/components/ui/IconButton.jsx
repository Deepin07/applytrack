// A button that shows only an icon. `label` is read out by screen readers and
// appears as a tooltip, since the icon alone has no text.
export default function IconButton({ label, icon: Icon, onClick }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="grid size-11 place-items-center rounded-full transition-colors hover:bg-ink/10"
    >
      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}
