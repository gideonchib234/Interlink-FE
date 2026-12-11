import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import buildersImage from '../../../assets/feature-builders.png';
import recognitionImage from '../../../assets/feature-recognition.png';
import miningImage from '../../../assets/feature-mining.png';

const slides = [
  {
    image: buildersImage,
    imageAlt: 'InterLink Labs page displayed on a mobile device',
    title: 'Backed by builders who ship.',
    description:
      'This spot is reserved for your real partners, investors, or press mentions once you have them.',
  },
  {
    image: recognitionImage,
    imageAlt: 'InterLink featured across media and industry events',
    title: 'Recognized where it matters.',
    description:
      "Swap this card for a real listing, award, or press mention as soon as you've earned one.",
  },
  {
    image: miningImage,
    imageAlt: 'InterLink app supporting daily digital asset mining',
    title: 'Free. No battery drain. Accumulate digital assets daily.',
    description:
      'One tap to mine anytime. No hardware, no setup — just your phone and a few seconds a day.',
  },
];

export function HomeHighlightsCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, [isPaused]);

  const showPrevious = () => {
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
  };

  const showNext = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  return (
    <section
      aria-label="InterLink highlights"
      aria-roledescription="carousel"
      className="bg-[#FBFAFF] px-6 py-16 sm:py-20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        const nextTarget = event.relatedTarget;
        if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
          setIsPaused(false);
        }
      }}
    >
      <div className="mx-auto max-w-4xl">
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
          >
            {slides.map((slide, index) => (
              <article
                key={slide.title}
                aria-hidden={activeSlide !== index}
                aria-label={`${index + 1} of ${slides.length}`}
                aria-roledescription="slide"
                className="flex min-w-full flex-col items-center px-1 text-center"
              >
                <img
                  src={slide.image}
                  alt={slide.imageAlt}
                  className="aspect-square w-full max-w-[300px] rounded-[24px] object-cover shadow-[0_12px_30px_rgba(54,44,110,0.12)]"
                />
                <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#171522] sm:text-4xl">
                  {slide.title}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#171522] sm:text-lg">
                  {slide.description}
                </p>
                <a
                  href="#blog"
                  tabIndex={activeSlide === index ? 0 : -1}
                  className="mt-2 inline-flex items-center gap-2 border-b border-[#171522] pb-0.5 text-sm font-semibold text-[#171522] hover:text-[#6C5CE7]"
                >
                  See more
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Previous slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-[#171522] transition-colors hover:border-[#6C5CE7] hover:text-[#6C5CE7]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2" role="group" aria-label="Choose a slide">
            {slides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Show slide ${index + 1}`}
                aria-current={activeSlide === index ? 'true' : undefined}
                className={`h-2.5 rounded-full transition-all ${
                  activeSlide === index ? 'w-6 bg-[#6C5CE7]' : 'w-2.5 bg-gray-200 hover:bg-gray-300'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={showNext}
            aria-label="Next slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-[#171522] transition-colors hover:border-[#6C5CE7] hover:text-[#6C5CE7]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
