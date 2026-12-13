/** Abertura com o logo. Os tempos ficam em globals.css (.splash). */
export const SPLASH_MS = 2800;

export function Splash() {
  return (
    <div role="status" aria-label="Carregando" className="splash fixed inset-0 z-50 grid place-items-center bg-bg">
      <div className="splash-content flex flex-col items-center gap-6">
        <span className="splash-mark relative grid size-24 place-items-center rounded-full bg-accent">
          <span className="splash-ring absolute inset-0 rounded-full border-2 border-accent" />
          <span className="splash-ring absolute inset-0 rounded-full border-2 border-accent [animation-delay:.9s]" />
          <svg viewBox="0 0 24 24" className="ml-1 size-10 fill-bg">
            <path d="M7 4.5v15L19.5 12z" />
          </svg>
        </span>
        <span aria-hidden className="flex font-heading text-5xl font-extrabold tracking-[0.2em]">
          {[..."VORTEX"].map((letter, i) => (
            <span key={i} className="splash-letter" style={{ animationDelay: `${0.45 + i * 0.09}s` }}>
              {letter}
            </span>
          ))}
        </span>
        <span className="h-0.5 w-48 overflow-hidden rounded-full bg-white/10">
          <span className="splash-bar block size-full bg-accent" />
        </span>
      </div>
    </div>
  );
}
