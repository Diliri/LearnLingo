import { useState } from 'react';
export function ReviewerAvatar({
  name,
  seed,
  size = 44,
}: {
  name: string;
  seed: string;
  size?: number;
}) {
  const [failed, setFailed] = useState(false);
  const initial = name.trim().charAt(0).toUpperCase() || '?';
  const src = `https://picsum.photos/seed/${encodeURIComponent(seed)}/200`;

  if (failed) {
    return (
      <span className="review-avatar review-avatar--fallback" aria-hidden="true">
        {initial}
      </span>
    );
  }

  return (
    <img
      className="review-avatar"
      src={src}
      alt={`${name} avatar`}
      width={size}
      height={size}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}