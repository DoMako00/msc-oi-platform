"use client";
import "./Showreel.css";
import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const VolumeMutedIcon = ({ size = 25 }) => (
  <svg
    aria-hidden="true"
    fill="none"
    height={size}
    viewBox="0 0 24 24"
    width={size}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M5 14h3l4 3V7L8 10H5z"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeWidth="1.7"
    />
    <path d="m16 9 4 6M20 9l-4 6" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
  </svg>
);

const VolumeOnIcon = ({ size = 25 }) => (
  <svg
    aria-hidden="true"
    fill="none"
    height={size}
    viewBox="0 0 24 24"
    width={size}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M5 14h3l4 3V7L8 10H5z"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeWidth="1.7"
    />
    <path
      d="M16 10.5a4 4 0 0 1 0 6"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.7"
    />
    <path
      d="M18.5 8a7.5 7.5 0 0 1 0 11"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.7"
    />
  </svg>
);

const Showreel = () => {
  const showreelSecRef = useRef(null);
  const audioRef = useRef(null);
  const [currentFrame, setCurrentFrame] = useState(1);
  const [isMuted, setIsMuted] = useState(true);
  const totalFrames = 6;
  const frameInterval = 500;

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted;
      setIsMuted(!isMuted);

      if (!audioRef.current.muted && audioRef.current.paused) {
        audioRef.current.play();
      }
    }
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1000px)", () => {
        const scrollTriggerInstances = [];

        const frameTimeline = gsap.timeline({ repeat: -1 });

        for (let i = 1; i <= totalFrames; i++) {
          frameTimeline.add(() => {
            setCurrentFrame(i);
          }, (i - 1) * (frameInterval / 1000));
        }

        if (audioRef.current) {
          audioRef.current.play().catch((error) => {});
        }

        const scrollTrigger = ScrollTrigger.create({
          trigger: showreelSecRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * 2}px`,
          pin: true,
          pinSpacing: true,
          onUpdate: (self) => {
            const progress = self.progress;

            const scaleValue = gsap.utils.mapRange(0, 1, 0.75, 1, progress);
            const borderRadiusValue =
              progress <= 0.5 ? gsap.utils.mapRange(0, 0.5, 2, 0, progress) : 0;

            gsap.set(".showreel-container", {
              scale: scaleValue,
              borderRadius: `${borderRadiusValue}rem`,
            });
          },
        });

        if (scrollTrigger) {
          scrollTriggerInstances.push(scrollTrigger);
        }

        const refreshHandler = () => {
          ScrollTrigger.refresh();
        };

        window.addEventListener("orientationchange", refreshHandler);
        window.addEventListener("resize", refreshHandler);

        const onLoad = () => ScrollTrigger.refresh();
        window.addEventListener("load", onLoad, { passive: true });

        return () => {
          frameTimeline.kill();

          scrollTriggerInstances.forEach((trigger) => trigger.kill());

          window.removeEventListener("orientationchange", refreshHandler);
          window.removeEventListener("resize", refreshHandler);
          window.removeEventListener("load", onLoad);
        };
      });

      mm.add("(max-width: 999px)", () => {
        const showreelSection = showreelSecRef.current;
        if (showreelSection) {
          gsap.set(showreelSection, { clearProps: "all" });
        }
        gsap.set(".showreel-container", { clearProps: "all" });

        const frameTimeline = gsap.timeline({ repeat: -1 });

        for (let i = 1; i <= totalFrames; i++) {
          frameTimeline.add(() => {
            setCurrentFrame(i);
          }, (i - 1) * (frameInterval / 1000));
        }

        ScrollTrigger.refresh();

        const refreshHandler = () => {
          ScrollTrigger.refresh();
        };

        window.addEventListener("orientationchange", refreshHandler);
        const onLoad = () => ScrollTrigger.refresh();
        window.addEventListener("load", onLoad, { passive: true });

        return () => {
          frameTimeline.kill();
          window.removeEventListener("orientationchange", refreshHandler);
          window.removeEventListener("load", onLoad);
        };
      });

      return () => {
        mm.revert();
      };
    },
    { scope: showreelSecRef }
  );

  return (
    <section className="showreel" ref={showreelSecRef}>
      <div className="showreel-container">
        <img
          src={`/showreel/showreel-frame-${currentFrame}.jpg`}
          alt="Showreel frame"
        />
      </div>

      <div className="volume-icon" onClick={toggleMute}>
        {isMuted ? (
          <VolumeMutedIcon size={25} />
        ) : (
          <VolumeOnIcon size={25} />
        )}
      </div>

      <audio
        ref={audioRef}
        src="/showreel/showreel_music.mp3"
        loop
        muted={isMuted}
      />
    </section>
  );
};

export default Showreel;
