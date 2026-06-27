"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BlogCard } from "@/components/blog/BlogCard";
import type { BlogPost } from "@/lib/sanity/types";
import { cn } from "@/lib/utils";

type LandingBlogSliderProps = {
  posts: BlogPost[];
};

export function LandingBlogSlider({ posts }: LandingBlogSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const autoplayRef = useRef<number | null>(null);
  const isPausedRef = useRef(false);
  const dragStartRef = useRef<number | null>(null);

  const resetAutoplay = () => {
    if (autoplayRef.current !== null) {
      window.clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    }

    if (isPausedRef.current || posts.length <= 1) return;

    autoplayRef.current = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % posts.length);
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
    setActiveIndex((index) => (index === 0 ? posts.length - 1 : index - 1));
    resetAutoplay();
  };

  const goToNext = () => {
    setActiveIndex((index) => (index + 1) % posts.length);
    resetAutoplay();
  };

  const goToSlide = (index: number) => {
    setActiveIndex(index);
    resetAutoplay();
  };

  const handleDragEnd = (clientX: number) => {
    if (dragStartRef.current === null) return;
    const distance = clientX - dragStartRef.current;
    dragStartRef.current = null;
    if (Math.abs(distance) < 42) return;
    if (distance > 0) goToPrevious();
    else goToNext();
  };

  useEffect(() => {
    resetAutoplay();

    return () => {
      if (autoplayRef.current !== null) window.clearInterval(autoplayRef.current);
    };
  }, [posts.length]);

  if (!posts.length) {
    return <p className="blog-empty" dir="rtl">هنوز نوشته‌ای برای نمایش وجود ندارد.</p>;
  }

  return (
    <div
      className="landing-blog-slider"
      onPointerEnter={pauseAutoplay}
      onPointerLeave={(event) => {
        handleDragEnd(event.clientX);
        resumeAutoplay();
      }}
      onMouseDown={(event) => {
        dragStartRef.current = event.clientX;
      }}
      onMouseUp={(event) => handleDragEnd(event.clientX)}
      onTouchStart={(event) => {
        pauseAutoplay();
        dragStartRef.current = event.touches[0]?.clientX ?? 0;
      }}
      onTouchEnd={(event) => {
        handleDragEnd(event.changedTouches[0]?.clientX ?? 0);
        resumeAutoplay();
      }}
    >
      <div className="landing-blog-viewport">
        <div
          className="landing-blog-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {posts.map((post) => (
            <div className="landing-blog-slide" key={post._id}>
              <BlogCard post={post} />
            </div>
          ))}
        </div>
      </div>

      {posts.length > 1 && (
        <div className="case-controls landing-blog-controls" aria-label="Blog preview controls">
          <button type="button" onClick={goToPrevious} aria-label="Previous blog post">
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <div className="case-dots" aria-label="Blog preview slides">
            {posts.map((post, index) => (
              <button
                key={post._id}
                type="button"
                className={cn(index === activeIndex && "is-active")}
                onClick={() => goToSlide(index)}
                aria-label={`Show ${post.title}`}
              />
            ))}
          </div>
          <button type="button" onClick={goToNext} aria-label="Next blog post">
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

