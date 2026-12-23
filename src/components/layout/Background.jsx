// The soft colour wash and the large glass circles behind the page.
// Purely decorative, so it is hidden from screen readers and ignores clicks.
export default function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-linear-to-br from-[#f3e6fb] via-[#f4f6ff] to-[#d5ecfb]"
    >
      <div className="absolute -top-[70vmax] -left-[25vmax] size-[110vmax] rounded-full border-2 border-paper/80 bg-linear-to-b from-rejected/20 from-50% to-interview/45" />
      <div className="absolute top-[12vmax] left-[52vmax] size-[80vmax] rounded-full border-2 border-paper/80 bg-linear-to-br from-interview/50 via-paper/40 via-35% to-applied/40" />
    </div>
  );
}
