"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/profile";
import { cn } from "@/lib/utils";

export function CaseStudySlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartRef = useRef<number | null>(null);
  const autoplayRef = useRef<number | null>(null);
  const isPausedRef = useRef(false);

  const resetAutoplay = () => {
    if (autoplayRef.current !== null) {
      window.clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    }

    if (isPausedRef.current) {
      return;
    }

    autoplayRef.current = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % profile.caseStudies.length);
    }, 4500);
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
    setActiveIndex((index) => (index === 0 ? profile.caseStudies.length - 1 : index - 1));
    resetAutoplay();
  };

  const goToNext = () => {
    setActiveIndex((index) => (index + 1) % profile.caseStudies.length);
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

  return (
    <div
      className="case-slider"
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
      <div className="case-viewport">
        <div className="case-track" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
          {profile.caseStudies.map((item) => (
            <div className="case-stage" key={item.title} onPointerEnter={pauseAutoplay}>
              <div className="case-media">
                <Image
                  src={item.image}
                  alt={`${item.title} mockup placeholder`}
                  width={1100}
                  height={720}
                  sizes="(max-width: 900px) 100vw, 58vw"
                  draggable={false}
                />
              </div>
              <article className="case-feature-card">
                <p>{item.type}</p>
                <h3>{item.title}</h3>
                <span>{item.summary}</span>
                <div className="case-tags">
                  {item.tags.map((tag) => (
                    <small key={tag}>{tag}</small>
                  ))}
                </div>
                <a
                  className="case-link"
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit ${item.title} case study`}
                >
                  Visit {item.title}
                </a>
              </article>
            </div>
          ))}
        </div>
      </div>

      <div className="case-controls" aria-label="Case study controls">
        <button type="button" onClick={goToPrevious} aria-label="Previous case study">
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <div className="case-dots" aria-label="Case study slides">
          {profile.caseStudies.map((item, index) => (
            <button
              key={item.title}
              type="button"
              className={cn(index === activeIndex && "is-active")}
              onClick={() => goToSlide(index)}
              aria-label={`Show ${item.title}`}
            />
          ))}
        </div>
        <button type="button" onClick={goToNext} aria-label="Next case study">
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
