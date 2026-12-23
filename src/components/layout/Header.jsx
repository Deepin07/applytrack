import { Plus } from "lucide-react";
import Button from "../ui/Button.jsx";

export default function Header({ onAdd }) {
  return (
    <header className="flex items-center justify-between gap-4">
      <h1 className="text-2xl font-medium tracking-tight">ApplyTrack</h1>
      <Button onClick={onAdd}>
        <Plus size={18} aria-hidden="true" />
        Add application
      </Button>
    </header>
  );
}
