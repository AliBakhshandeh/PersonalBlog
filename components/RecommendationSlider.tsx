"use client";

import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { profile } from "@/lib/profile";
import { cn } from "@/lib/utils";

export function RecommendationSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportHeight, setViewportHeight] = useState<number | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const dragStartRef = useRef<number | null>(null);
  const autoplayRef = useRef<number | null>(null);
  const isPausedRef = useRef(false);

  const updateViewportHeight = useCallback(() => {
    const activeCard = cardRefs.current[activeIndex];
    if (!activeCard) return;

    setViewportHeight(Math.ceil(activeCard.getBoundingClientRect().height));
  }, [activeIndex]);

  const resetAutoplay = () => {
    if (autoplayRef.current !== null) {
      window.clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    }

    if (isPausedRef.current) {
      return;
    }

    autoplayRef.current = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % profile.recommendations.length);
    }, 5200);
  };

  const pauseAutoplay = () => {
    isPausedRef.current = true;

    if (autoplayRef.current !== null) {
      window.clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    }
  };

  const resumeAutoplay = () => {
    isPausedRef.current = false;
    resetAutoplay();
  };

  const goToPrevious = () => {
    setActiveIndex((index) => (index === 0 ? profile.recommendations.length - 1 : index - 1));
    resetAutoplay();
  };

  const goToNext = () => {
    setActiveIndex((index) => (index + 1) % profile.recommendations.length);
    resetAutoplay();
  };

  const goToSlide = (index: number) => {
    setActiveIndex(index);
    resetAutoplay();
  };

  const handleDragStart = (clientX: number) => {
    dragStartRef.current = clientX;
  };

  const handleDragEnd = (clientX: number) => {
    if (dragStartRef.current === null) return;

    const distance = clientX - dragStartRef.current;
    dragStartRef.current = null;

    if (Math.abs(distance) < 42) return;
    if (distance > 0) {
      goToPrevious();
    } else {
      goToNext();
    }
  };

  useEffect(() => {
    resetAutoplay();

    return () => {
      if (autoplayRef.current !== null) {
        window.clearInterval(autoplayRef.current);
      }
    };
  }, []);

  useEffect(() => {
    updateViewportHeight();

    const activeCard = cardRefs.current[activeIndex];
    if (!activeCard) return;

    const observer = new ResizeObserver(updateViewportHeight);
    observer.observe(activeCard);
    window.addEventListener("resize", updateViewportHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateViewportHeight);
    };
  }, [activeIndex, updateViewportHeight]);

  return (
    <div
      className="recommendation-slider"
      onPointerEnter={pauseAutoplay}
      onMouseDown={(event) => handleDragStart(event.clientX)}
      onMouseUp={(event) => handleDragEnd(event.clientX)}
      onPointerLeave={(event) => {
        handleDragEnd(event.clientX);
        resumeAutoplay();
      }}
      onFocus={pauseAutoplay}
      onBlur={resumeAutoplay}
      onTouchStart={(event) => {
        pauseAutoplay();
        handleDragStart(event.touches[0]?.clientX ?? 0);
      }}
      onTouchEnd={(event) => {
        handleDragEnd(event.changedTouches[0]?.clientX ?? 0);
        resumeAutoplay();
      }}
    >
      <div
        className="recommendation-viewport"
        style={viewportHeight ? { height: `${viewportHeight}px` } : undefined}
      >
        <div
          className="recommendation-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {profile.recommendations.map((item, index) => (
            <article
              className="recommendation-card"
              key={item.quote}
              ref={(element) => {
                cardRefs.current[index] = element;
              }}
              onPointerEnter={pauseAutoplay}
            >
              <Quote size={26} aria-hidden="true" />
              <div className="recommendation-copy">
                <p>{item.quote}</p>
              </div>
              <div>
                <strong>{item.name}</strong>
                <span>{item.role}</span>
                <small>{item.relation}</small>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="recommendation-controls" aria-label="Recommendation controls">
        <button type="button" onClick={goToPrevious} aria-label="Previous recommendation">
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <div className="recommendation-dots" aria-label="Recommendation slides">
          {profile.recommendations.map((item, index) => (
            <button
              key={item.quote}
              type="button"
              className={cn(index === activeIndex && "is-active")}
              onClick={() => goToSlide(index)}
              aria-label={`Show recommendation ${index + 1}`}
            />
          ))}
        </div>
        <button type="button" onClick={goToNext} aria-label="Next recommendation">
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
