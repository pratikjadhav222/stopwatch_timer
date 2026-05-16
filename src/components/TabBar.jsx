export default function TabBar({ tab, setTab }) {
  const tabs = ['stopwatch', 'timer'];

  return (
    <div className="flex bg-zinc-900 rounded-2xl p-1.5 mb-6 border border-zinc-800">
      {tabs.map(t => (
        <button
          key={t}
          onClick={() => setTab(t)}
          className={`flex-1 py-3 rounded-xl text-sm font-semibold capitalize transition-all duration-200 cursor-pointer ${
            tab === t
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
              : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800'
          }`}
        >
          {t === 'stopwatch' ? '⏱ Stopwatch' : '⏳ Timer'}
        </button>
      ))}
    </div>
  );
}
