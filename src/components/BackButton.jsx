import { ArrowLeft } from "lucide-react";

// One back button used on every screen. The label defaults to "Back".
export default function BackButton({ onClick, label = "Back" }) {
  return (
    <button type="button" className="btn btn-back" onClick={onClick}>
      <ArrowLeft size={18} aria-hidden="true" /> {label}
    </button>
  );
}