"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const SLIDES = [
  {
    src: "/carousel/01.png",
    alt: "Tabby cat and puppy resting together on green grass",
    caption: "Every animal deserves help nearby",
  },
  {
    src: "/carousel/02.png",
    alt: "Small brown puppy sitting outdoors",
    caption: "Find care in seconds, not hours",
  },
  {
    src: "/carousel/03.png",
    alt: "Monkeys at an ornate temple in India",
    caption: "Wildlife and strays across India",
  },
  {
    src: "/carousel/04.png",
    alt: "Dog and tabby cat cuddling on green plants",
    caption: "One form. Real people to call.",
  },
  {
    src: "/carousel/05.png",
    alt: "Curious tabby kitten with green eyes",
    caption: "Help is closer than you think",
  },
  {
    src: "/carousel/06.png",
    alt: "Monkey sitting outdoors in warm light",
    caption: "Volunteers ready across India",
  },
  {
    src: "/carousel/07.png",
    alt: "Light brown puppy looking at the camera",
    caption: "Reach someone who can help",
  },
  {
    src: "/carousel/08.png",
    alt: "Golden dog in profile outdoors",
    caption: "Dogs, cats, birds, and more",
  },
  {
    src: "/carousel/09.png",
    alt: "Young tabby kitten peeking over a ledge",
    caption: "Small steps can save a life",
  },
  {
    src: "/carousel/10.png",
    alt: "Four tabby kittens sleeping on a quilt",
    caption: "Every life matters",
  },
  {
    src: "/carousel/11.png",
    alt: "Street dog resting on reddish earth",
    caption: "Local helpers know the area",
  },
  {
    src: "/carousel/12.png",
    alt: "Two puppies resting under weathered wood",
    caption: "Community care makes a difference",
  },
  {
    src: "/carousel/13.png",
    alt: "Monkey lying on a rock in sunlight",
    caption: "From cities to temples to streets",
  },
  {
    src: "/carousel/14.png",
    alt: "Two tabby kittens sleeping on a stone step",
    caption: "Real help when it matters most",
  },
] as const;

const INTERVAL_MS = 5000;

export function AnimalCarousel() {
  const [index, setIndex] = useState(0);

  const goTo = useCallback((next: number) => {
    setIndex((next + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      className="relative overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] shadow-md"
      aria-roledescription="carousel"
      aria-label="Animals we help"
    >
      <div className="relative aspect-[16/9] w-full sm:aspect-[21/9]">
        {SLIDES.map((slide, i) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              i === index ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            aria-hidden={i !== index}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              sizes="(max-width: 768px) 100vw, 720px"
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(61, 50, 40, 0.78) 0%, rgba(61, 50, 40, 0.12) 45%, transparent 100%)",
              }}
            />
            <p className="absolute bottom-4 left-4 right-4 text-balance text-sm font-medium text-white sm:text-base">
              {slide.caption}
            </p>
          </div>
        ))}
      </div>

      <div
        className="flex justify-center border-t border-[color:var(--border)] bg-[color:var(--accent-soft)] px-4 py-3"
        role="tablist"
        aria-label="Choose slide"
      >
        <div className="flex max-w-full flex-wrap justify-center gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Slide ${i + 1} of ${SLIDES.length}`}
              onClick={() => goTo(i)}
              className={`h-2.5 shrink-0 rounded-full transition-all ${
                i === index
                  ? "w-7 bg-[color:var(--accent)]"
                  : "w-2.5 bg-[color:var(--border)] hover:bg-[color:var(--accent)]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
