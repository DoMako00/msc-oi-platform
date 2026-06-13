'use client';

import HomeHeroSection from '@/components/HomeHeroSection/HomeHeroSection';
import CTACard from '@/components/CTACard/CTACard';
import Footer from '@/components/Footer/Footer';
import Showreel from '@/components/Showreel/Showreel';
import Spotlight from '@/components/Spotlight/Spotlight';
import Button from '@/components/Button/Button';
import WorkItemsGrid from '@/components/WorkItemsGrid/WorkItemsGrid';
import ClientReviewsSection from '@/components/ClientReviewsSection/ClientReviewsSection';
import {OtisOfferingsSection} from '@/components/vendor-sections/OtisOfferingsSection';
import TeamCards from '@/components/TeamCards/TeamCards';
import {courses} from '@/features/courses/mock';
import {gameTrackCards} from '@/features/game/mock';

export function LandingPage() {
  return (
    <>
      <HomeHeroSection
        title="Microsoft Student Clubs OI"
        eyebrow="MSC OI Learning Platform"
        meta="MLSA Community / Courses / Practice"
        description="Microsoft Student Club - OI is a student technology community connected to the Microsoft Learn Student Ambassadors ecosystem, helping students learn, build, practice, and collaborate through structured technical programs."
        ctaLabel="Start learning"
        ctaHref="/courses"
      />

      <Showreel />

      <section className="landing-band landing-band--soft">
        <div className="container landing-grid">
          <div>
            <p className="sm landing-kicker">Who we are</p>
            <h2>A student community for applied tech growth.</h2>
          </div>
          <div className="landing-card-grid">
            {[
              'Part of the Microsoft Learn Student Ambassadors club ecosystem.',
              'Focused on practical learning, technical workshops, and peer-led growth.',
              'Built for students who want to move from fundamentals to real projects.',
              'Combines courses, practice challenges, progress tracking, and community activity.'
            ].map((feature) => (
              <article className="landing-card" key={feature}>
                <p>{feature}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClientReviewsSection />

      <WorkItemsGrid items={gameTrackCards} stickyOnScroll={true} />

      <TeamCards />

      <OtisOfferingsSection />

      <section className="landing-band landing-band--warm">
        <div className="container">
          <div className="landing-section-head">
            <div>
              <p className="sm landing-kicker">Courses preview</p>
              <h2>Continue by track</h2>
            </div>
            <Button href="/courses">View catalog</Button>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {courses.map((course) => (
              <article className="course-preview-card" key={course.id}>
                <p className="sm"><span className="badge badge--muted">{course.track}</span></p>
                <h3>{course.title}</h3>
                <p className="mt-4">{course.description}</p>
                <div className="course-preview-card__meter">
                  <span style={{width: `${course.progress}%`}} />
                </div>
                <p className="sm mt-3">{course.progress}% complete</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Spotlight />

      <CTACard
        eyebrow="Ready for MSC OI"
        intro="Join Microsoft Student Clubs OI to learn with peers, practice by technical track, and turn community activity into measurable progress."
        primaryLabel="Login / Register"
        primaryHref="/auth"
        title="Practice system"
        firstParagraph="Choose a track, select Normal or Ranked mode, pick a time window, and practice with challenges aligned to club learning paths."
        secondParagraph="Normal mode supports low-pressure skill building. Ranked mode adds XP, RP, leaderboards, and visible progression."
        secondaryLabel="Explore game"
        secondaryHref="/game"
      />

      <Footer
        headline="Build skills that compound"
        buttonLabel="Join MSC OI"
        buttonHref="/auth"
        location="Cairo, EG"
        author="Microsoft Student Clubs OI"
        copyright="MSC OI"
      />
    </>
  );
}
