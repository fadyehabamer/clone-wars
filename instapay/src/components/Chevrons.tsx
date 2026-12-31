/** The double chevron from the wordmark. It points the way the page reads. */
export function Chevrons({ className = '' }: { className?: string }) {
  return (
    <svg className={`chevrons ${className}`} viewBox="0 0 150 122" aria-hidden="true">
      <path className="chevrons__a" d="M37 0H69L103 59L33 122H1L71 59Z" />
      <path className="chevrons__b" d="M83 0H115L149 59L80 122H47L117 59Z" />
    </svg>
  )
}
