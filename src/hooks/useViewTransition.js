"use client";
import { useTransitionRouter } from "next-view-transitions";
import { playPageWipe } from "@/utils/pageWipe";

export const useViewTransition = () => {
  const router = useTransitionRouter();

  function slideInOut(href, onRouteChange) {
    playPageWipe({
      hold: 0.75,
      onFilled: () => {
        router.push(href);

        if (onRouteChange) {
          onRouteChange();
        }
      },
    });
  }

  const navigateWithTransition = (href, onRouteChange, options = {}) => {
    const currentPath = window.location.pathname;
    if (currentPath === href) {
      return;
    }

    slideInOut(href, onRouteChange);
  };

  return { navigateWithTransition, playPageWipe, router };
};
