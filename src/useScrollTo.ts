import { useRef } from 'react';
import type { RefObject } from 'react';

export type ScrollTarget = string | RefObject<HTMLElement | null> | null;

export const useScrollTo = () => {
  const homeRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const workRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const promotionsRef = useRef<HTMLDivElement>(null);

  const refsByName: Record<string, RefObject<HTMLElement | null>> = {
    homeRef, aboutRef, workRef, contactRef, promotionsRef,
  };

  const scrollToSection = (target: ScrollTarget) => {
    const el = typeof target === 'string' ? refsByName[target]?.current : target?.current;
    if (el) {
      window.scrollTo({ top: el.offsetTop, behavior: 'smooth' });
    } else {
      console.error("Scroll target invalid:", target);
    }
  };

  return {
    scrollToSection,
    homeRef,
    aboutRef,
    workRef,
    contactRef,
    promotionsRef
  };
};
