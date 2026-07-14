export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="18" cy="18" r="17" stroke="#2D6A4F" strokeWidth="2" />
        <path
          d="M10 14C12 10 14 18 18 14C22 10 24 18 26 14"
          stroke="#2D6A4F"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M10 20C12 16 14 24 18 20C22 16 24 24 26 20"
          stroke="#52B788"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="18" cy="18" r="3" fill="#2D6A4F" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-serif text-lg font-bold text-fondo-oscuro tracking-tight">
          Cauce
        </span>
        <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-selva">
          Colectivo
        </span>
      </div>
    </div>
  );
}
