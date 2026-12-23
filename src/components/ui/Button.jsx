const VARIANTS = {
  primary: "bg-ink text-paper hover:bg-ink/85",
  secondary: "border border-line bg-paper/70 hover:bg-paper",
};

// `...props` passes everything else (onClick, type, disabled) to the button.
export default function Button({ variant = "primary", children, ...props }) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium whitespace-nowrap transition-colors ${VARIANTS[variant]}`}
      {...props}
    >
      {children}
    </button>
  );
}
