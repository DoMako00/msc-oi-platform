import type {Metadata} from 'next';
import {Suspense} from 'react';
import {setRequestLocale} from 'next-intl/server';
import CTACard from '@/components/CTACard/CTACard';
import Footer from '@/components/Footer/Footer';
import {GameOverviewClient} from '@/features/game/GameOverviewClient';

type Props = {
  params: Promise<{locale: string}>;
};

export const metadata: Metadata = {
  title: 'Game | MSC OI',
  description:
    'Choose MSC OI game tracks, modes, time windows, ranks, and leaderboards.'
};

export default async function GamePage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);

  return (
    <>
      <Suspense fallback={<section className="app-shell"><div className="container"><p>Loading game...</p></div></section>}>
        <GameOverviewClient />
      </Suspense>
      <CTACard
        eyebrow="Events"
        intro="Game events are structured for weekly club activity, ranked pushes, and track-specific practice nights."
        primaryLabel="View dashboard"
        primaryHref="/dashboard"
        title="Normal or Ranked"
        firstParagraph="Normal mode is XP-only and designed for low-pressure practice."
        secondParagraph="Ranked mode grants XP and RP, affecting leaderboards and rank progression."
        secondaryLabel="Start flow"
        secondaryHref="/game"
      />
      <Footer
        headline="Every solve can move you forward"
        buttonLabel="Open courses"
        buttonHref="/courses"
        location="Cairo, EG"
        author="Microsoft Student Clubs OI"
        copyright="MSC OI"
      />
    </>
  );
}
