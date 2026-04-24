"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollObserverProps {
  children: React.ReactNode;
  className?: string;
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

export function ScrollObserver({
  children,
  className = "",
  threshold = 0.1,
  rootMargin = "0px 0px -10% 0px",
  triggerOnce = true,
}: ScrollObserverProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) {
            observer.unobserve(entry.target);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold, rootMargin, triggerOnce]);

  return (
    <div
      ref={ref}
      className={`${className} ${
        isVisible ? "animate-fade-in visible" : "animate-on-scroll"
      }`}
    >
      {children}
    </div>
  );
}