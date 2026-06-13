'use client';

import {useMemo, useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {useQuery} from '@tanstack/react-query';
import Button from '@/components/Button/Button';
import {getGameOverview} from '@/lib/api';
import {queryKeys} from '@/lib/queryKeys';
import type {GameMode, GameQuestion, GameTrack, TimeMode} from './types';
import './GameOverview.css';

type GameState = 'setup' | 'playing' | 'complete';

const trackSlugMap: Record<string, GameTrack> = {
  frontend: 'Frontend',
  backend: 'Backend',
  'game-dev': 'Game Dev',
  'ui-ux': 'UI/UX',
  mobile: 'Mobile',
  'cyber-security': 'Cyber Security'
};

function getInitialTrack(searchTrack: string | null): GameTrack {
  return searchTrack && trackSlugMap[searchTrack] ? trackSlugMap[searchTrack] : 'Frontend';
}

function buildDeck(questions: GameQuestion[], track: GameTrack) {
  const focused = questions.filter((question) => question.track === track);
  const fallback = questions.filter((question) => question.track !== track).slice(0, 2);
  return [...focused, ...fallback].slice(0, 4);
}

export function GameOverviewClient() {
  const searchParams = useSearchParams();
  const {data, isLoading} = useQuery({
    queryKey: queryKeys.gameOverview,
    queryFn: getGameOverview
  });

  const [track, setTrack] = useState<GameTrack>(() => getInitialTrack(searchParams.get('track')));
  const [mode, setMode] = useState<GameMode>('Normal');
  const [time, setTime] = useState<TimeMode>(5);
  const [state, setState] = useState<GameState>('setup');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Array<{questionId: string; correct: boolean; xp: number}>>([]);

  const deck = useMemo(() => buildDeck(data?.questions ?? [], track), [data?.questions, track]);
  const activeQuestion = deck[questionIndex];
  const correctCount = answers.filter((answer) => answer.correct).length;
  const earnedXp = answers.reduce((total, answer) => total + (answer.correct ? answer.xp : 20), 0);
  const earnedRp = mode === 'Ranked' ? correctCount * 45 + Math.max(0, correctCount - 1) * 15 : 0;
  const accuracy = answers.length ? Math.round((correctCount / answers.length) * 100) : 0;
  const progress = deck.length ? ((questionIndex + (selectedAnswer === null ? 0 : 1)) / deck.length) * 100 : 0;

  const startMatch = () => {
    setState('playing');
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswers([]);
  };

  const submitAnswer = (answerIndex: number) => {
    if (!activeQuestion || selectedAnswer !== null) return;

    setSelectedAnswer(answerIndex);
    setAnswers((current) => [
      ...current,
      {
        questionId: activeQuestion.id,
        correct: answerIndex === activeQuestion.answerIndex,
        xp: activeQuestion.xp
      }
    ]);
  };

  const nextQuestion = () => {
    if (questionIndex >= deck.length - 1) {
      setState('complete');
      return;
    }

    setQuestionIndex((current) => current + 1);
    setSelectedAnswer(null);
  };

  if (isLoading || !data) {
    return (
      <section className="game-shell">
        <div className="container"><p>Loading game...</p></div>
      </section>
    );
  }

  return (
    <section className="game-shell">
      <div className="container">
        <div className="game-hero">
          <div>
            <p className="sm">MSC OI Game</p>
            <h1>Challenge arena</h1>
            <p className="lg">
              Pick a track, enter a timed run, answer real technical prompts,
              and earn XP. Ranked mode adds RP and leaderboard pressure.
            </p>
          </div>
          <div className="game-profile-card">
            <p className="sm">Current profile</p>
            <h3>{data.profile.rank}</h3>
            <div className="game-stat-grid">
              <span>XP <strong>{data.profile.xp.toLocaleString()}</strong></span>
              <span>RP <strong>{data.profile.rp.toLocaleString()}</strong></span>
              <span>Wins <strong>{data.profile.wins}</strong></span>
              <span>ACC <strong>{data.profile.accuracy}%</strong></span>
            </div>
          </div>
        </div>

        <div className="game-layout">
          <aside className="game-panel game-setup-panel">
            <p className="sm">Match setup</p>
            <h3>Build your run</h3>

            <div className="game-option-group">
              <span>Track</span>
              <div className="game-option-grid">
                {data.tracks.map((item) => (
                  <button
                    className={track === item ? 'is-active' : ''}
                    key={item}
                    onClick={() => {
                      setTrack(item);
                      setState('setup');
                      setQuestionIndex(0);
                      setSelectedAnswer(null);
                      setAnswers([]);
                    }}
                    type="button"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="game-option-group">
              <span>Mode</span>
              <div className="game-option-grid game-option-grid--two">
                {data.modes.map((item) => (
                  <button
                    className={mode === item.mode ? 'is-active' : ''}
                    key={item.mode}
                    onClick={() => setMode(item.mode)}
                    type="button"
                  >
                    {item.mode}
                    <small>{item.reward}</small>
                  </button>
                ))}
              </div>
            </div>

            <div className="game-option-group">
              <span>Timer</span>
              <div className="game-option-grid game-option-grid--time">
                {data.timeModes.map((item) => (
                  <button className={time === item ? 'is-active' : ''} key={item} onClick={() => setTime(item)} type="button">
                    {item}m
                  </button>
                ))}
              </div>
            </div>

            <button className="game-start-button" onClick={startMatch} type="button">
              {state === 'setup' ? 'Start live run' : 'Restart run'}
            </button>
          </aside>

          <main className="game-panel game-arena">
            <div className="game-arena-top">
              <div>
                <p className="sm">{track} / {mode} / {time} min</p>
                <h2>{state === 'complete' ? 'Run complete' : activeQuestion?.difficulty ?? 'Ready'}</h2>
              </div>
              <div className="game-timer" aria-label="Run timer">
                <span>{state === 'playing' ? `${time}:00` : '--:--'}</span>
                <small>{questionIndex + 1}/{deck.length || 1}</small>
              </div>
            </div>

            <div className="game-progress">
              <span style={{width: `${progress}%`}} />
            </div>

            {state === 'setup' ? (
              <div className="game-empty-state">
                <h3>Ready room</h3>
                <p>
                  Your deck has {deck.length} live prompts for {track}. Start the run,
                  answer each card, and review the explanation after every solve.
                </p>
              </div>
            ) : null}

            {state === 'playing' && activeQuestion ? (
              <div className="game-question-card">
                <p className="sm">Question {questionIndex + 1}</p>
                <h3>{activeQuestion.prompt}</h3>
                <div className="game-answer-grid">
                  {activeQuestion.options.map((option, index) => {
                    const isCorrect = index === activeQuestion.answerIndex;
                    const isSelected = selectedAnswer === index;
                    const showResult = selectedAnswer !== null;

                    return (
                      <button
                        className={[
                          showResult && isCorrect ? 'is-correct' : '',
                          showResult && isSelected && !isCorrect ? 'is-wrong' : ''
                        ].filter(Boolean).join(' ')}
                        disabled={showResult}
                        key={option}
                        onClick={() => submitAnswer(index)}
                        type="button"
                      >
                        <span>{String.fromCharCode(65 + index)}</span>
                        {option}
                      </button>
                    );
                  })}
                </div>
                {selectedAnswer !== null ? (
                  <div className="game-feedback">
                    <strong>{selectedAnswer === activeQuestion.answerIndex ? 'Correct solve' : 'Missed solve'}</strong>
                    <p>{activeQuestion.explanation}</p>
                    <button onClick={nextQuestion} type="button">
                      {questionIndex >= deck.length - 1 ? 'Finish run' : 'Next prompt'}
                    </button>
                  </div>
                ) : null}
              </div>
            ) : null}

            {state === 'complete' ? (
              <div className="game-result">
                <p className="sm">Run report</p>
                <h3>{correctCount}/{deck.length} solved</h3>
                <div className="game-result-grid">
                  <span>Accuracy <strong>{accuracy}%</strong></span>
                  <span>XP gained <strong>+{earnedXp}</strong></span>
                  <span>RP gained <strong>+{earnedRp}</strong></span>
                </div>
                <div className="game-result-actions">
                  <button onClick={startMatch} type="button">Replay track</button>
                  <Button href="/courses" variant="secondary">Train with courses</Button>
                </div>
              </div>
            ) : null}
          </main>
        </div>

        <div className="game-bottom-grid">
          <article className="game-panel">
            <p className="sm">Ranks</p>
            <div className="game-rank-list">
              {data.ranks.map((rank) => (
                <span className={rank === data.profile.rank ? 'is-current' : ''} key={rank}>{rank}</span>
              ))}
            </div>
          </article>

          <article className="game-panel">
            <p className="sm">Live leaderboard</p>
            <div className="game-leaderboard">
              {data.leaderboards.map((entry) => (
                <div className="game-leaderboard-row" key={entry.rank}>
                  <strong>#{entry.rank}</strong>
                  <span>{entry.name}</span>
                  <small>{entry.track} / {entry.timeMode}m</small>
                  <b>{entry.rp} RP</b>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
