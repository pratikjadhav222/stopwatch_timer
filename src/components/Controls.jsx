export default function Controls({ children }) {
  return (
    <div className="flex gap-3">
      {children}
    </div>
  );
}

export function Btn({ variant = 'secondary', onClick, disabled, children }) {
  const base =
    'flex-1 py-4 rounded-2xl text-sm font-semibold transition-all duration-150 cursor-pointer active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed disabled:active:scale-100';

  const variants = {
    primary:
      'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 hover:bg-indigo-500',
    secondary:
      'bg-zinc-800 text-zinc-300 border border-zinc-700 hover:bg-zinc-700 hover:text-white',
    danger:
      'bg-zinc-800 text-red-400 border border-zinc-700 hover:bg-red-950 hover:border-red-900',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]}`}
    >
      {children}
    </button>
  );
}
