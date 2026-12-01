import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('boys');
  const [isHeaderCollapsed, setIsHeaderCollapsed] = useState(false);
  const [data, setData] = useState({
    gender: {
      boys: { teams: [], unassigned: [] },
      girls: { teams: [], unassigned: [] },
    },
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // In production this would fetch from our API
        const demoData = {
          gender: {
            boys: {
              teams: [
                { name: 'Boys U10 Thunder', players: ['John D.', 'Mike S.'] },
                { name: 'Boys U10 Lightning', players: ['Tom R.', 'Sam B.'] },
              ],
              unassigned: ['Alex M.', 'Chris P.'],
            },
            girls: {
              teams: [{ name: 'Girls U10 Diamonds', players: ['Sarah L.', 'Emma K.'] }],
              unassigned: ['Lisa R.'],
            },
          },
        };
        setData(demoData);
        setIsLoading(false);
      } catch (err) {
        setError(err.message);
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      // Header is fixed and main's reserved space is constant, so collapsing
      // never changes the document height.
      setIsHeaderCollapsed(window.scrollY > 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  if (error) {
    return <div className="p-4 text-red-500">Error loading data: {error}</div>;
  }

  const genderLabel = activeTab === 'boys' ? 'Boys' : 'Girls';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header
        className={`fixed inset-x-0 top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur transition-all duration-200 ${
          isHeaderCollapsed ? 'py-2 shadow-sm' : 'py-6 shadow-md sm:py-8'
        }`}
      >
        <div className="mx-auto w-full max-w-4xl px-4">
          <h1
            className={`truncate whitespace-nowrap font-bold transition-all duration-200 ${
              isHeaderCollapsed ? 'text-lg' : 'text-lg sm:text-2xl'
            }`}
          >
            Futsal Registration Dashboard
          </h1>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl px-4 pb-6 pt-24 sm:pt-32">
        <div
          role="tablist"
          aria-label="Gender"
          className="mb-4 grid w-full grid-cols-2 rounded-lg bg-slate-200 p-1"
        >
          {['boys', 'girls'].map((gender) => {
            const isActive = activeTab === gender;
            return (
              <button
                key={gender}
                id={`tab-${gender}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="roster-panel"
                onClick={() => setActiveTab(gender)}
                className={`rounded-md px-3 py-2 text-sm font-medium transition ${
                  isActive ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {gender === 'boys' ? 'Boys Teams' : 'Girls Teams'}
              </button>
            );
          })}
        </div>

        <div
          id="roster-panel"
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          className="grid gap-6 md:grid-cols-2"
        >
          <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="text-lg font-semibold">{genderLabel} Teams</h2>
            <div className="mt-4 space-y-4">
              {data.gender[activeTab].teams.map((team, idx) => (
                <div key={idx}>
                  <h3 className="text-base font-semibold">{team.name}</h3>
                  <ul className="mt-2 space-y-1">
                    {team.players.map((player, pidx) => (
                      <li key={pidx} className="pl-4">
                        {player}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="text-lg font-semibold">{genderLabel} Players Needing Teams</h2>
            <ul className="mt-4 space-y-1">
              {data.gender[activeTab].unassigned.map((player, idx) => (
                <li key={idx} className="pl-4">
                  {player}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
