export function Windrad(props: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={props.className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 12 L10.5 9 L12 3 L13.5 9 Z" fill="currentColor" />
      <path d="M12 12 L10.5 9 L12 3 L13.5 9 Z" fill="currentColor" transform="rotate(120 12 12)" />
      <path d="M12 12 L10.5 9 L12 3 L13.5 9 Z" fill="currentColor" transform="rotate(240 12 12)" />
    </svg>
  );
}
