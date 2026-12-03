/**
 * ImageWithFallback
 * Robust image component with branded fallback.
 * Images are immediately visible (no opacity fade-in that could leave containers blank).
 */
import { useState } from 'react'

export default function ImageWithFallback({
  src,
  alt,
  className = '',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  style = {},
  objectPosition = 'center center',
  objectFit = 'cover'
}) {
  const [hasError, setHasError] = useState(false)

  if (hasError) {
    return (
      <div
        className={`image-fallback ${className}`}
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#EFE3D6',
          color: '#7A5645',
        }}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
          <circle cx="9" cy="9" r="2" />
          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
        </svg>
        <span style={{ marginTop: '8px', fontSize: '0.82rem', fontWeight: 600 }}>
          Ajanta's Salon
        </span>
        <span style={{ fontSize: '0.72rem', opacity: 0.75, marginTop: '2px' }}>
          Nashik
        </span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt || "Ajanta's Salon for He & She"}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      sizes={sizes}
      onError={() => setHasError(true)}
      className={className}
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
        objectFit,
        objectPosition,
        ...style
      }}
    />
  )
}
