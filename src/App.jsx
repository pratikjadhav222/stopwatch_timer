import { useState } from 'react';
import TabBar from './components/TabBar';
import Stopwatch from './components/Stopwatch';
import Timer from './components/Timer';

export default function App() {
  const [tab, setTab] = useState('stopwatch');

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-xs font-semibold text-zinc-600 tracking-widest uppercase">
            Stopwatch &amp; Timer
          </h1>
        </div>

        {/* Tabs */}
        <TabBar tab={tab} setTab={setTab} />

        {/* Active view */}
        {tab === 'stopwatch' ? <Stopwatch /> : <Timer />}
      </div>
    </div>
  );
}
