'use client';

import {useQuery} from '@tanstack/react-query';
import Button from '@/components/Button/Button';
import {getDashboardSummary} from '@/lib/api';
import {queryKeys} from '@/lib/queryKeys';

export function DashboardClient() {
  const {data, isLoading} = useQuery({
    queryKey: queryKeys.dashboard,
    queryFn: getDashboardSummary
  });

  if (isLoading || !data) {
    return (
      <section className="app-shell">
        <div className="container"><p>Loading dashboard...</p></div>
      </section>
    );
  }

  return (
    <section className="app-shell">
      <div className="container">
        <div className="app-header">
          <p className="sm">Authenticated</p>
          <h1>Home Dashboard</h1>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="app-panel">
            <p className="sm">Continue learning</p>
            <div className="mt-5 grid gap-4">
              {data.continueLearning.map((course) => (
                <div className="app-list-row" key={course.id}>
                  <h3>{course.title}</h3>
                  <p>{course.description}</p>
                  <div className="progress-track mt-4">
                    <span style={{width: `${course.progress}%`}} />
                  </div>
                  <div className="mt-4">
                    <Button href={`/courses/${course.slug}`}>Resume learning</Button>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="app-panel app-panel--muted">
            <p className="sm">Game summary</p>
            <h3>{data.gameProfile.rank}</h3>
            <p><span className="badge badge--accent">XP</span> {data.gameProfile.xp.toLocaleString()}</p>
            <p>RP {data.gameProfile.rp.toLocaleString()}</p>
            <p>Wins {data.gameProfile.wins}</p>
            <p>Accuracy {data.gameProfile.accuracy}%</p>
          </article>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {data.highlights.map((highlight) => (
            <article className="app-panel" key={highlight.id}>
              <p className="sm">Highlight</p>
              <h3>{highlight.title}</h3>
              <p>{highlight.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
