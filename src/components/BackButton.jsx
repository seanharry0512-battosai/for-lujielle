import { ArrowLeft } from "lucide-react";

// Used on every inner screen (flower, gallery, song, letter).
export default function BackButton({ onClick }) {
  return (
    <button className="btn btn-back" onClick={onClick}>
      <ArrowLeft size={18} /> Back to Home
    </button>
  );
}
