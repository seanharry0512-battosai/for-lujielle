import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";

// Shows a pink placeholder if the picture is missing or fails to load.
export default function SafeImage({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`img-fallback ${className}`} role="img" aria-label={alt}>
        <ImageIcon size={32} />
      </div>
    );
  }
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
