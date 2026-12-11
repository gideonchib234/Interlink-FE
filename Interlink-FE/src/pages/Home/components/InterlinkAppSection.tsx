import type { ReactNode } from 'react';
import {
  ArrowUp,
  Hexagon,
  Search,
  Smartphone,
  Sparkles,
} from 'lucide-react';

type FeatureItem = {
  icon: ReactNode;
  label: string;
};

const features: FeatureItem[] = [
  {
    icon: <Search className="h-4 w-4 text-[#6C5CE7]" />,
    label: 'Free to start',
  },
  {
    icon: <Sparkles className="h-4 w-4 text-[#6C5CE7]" />,
    label: 'No hardware',
  },
  {
    icon: <Smartphone className="h-4 w-4 text-[#6C5CE7]" />,
    label: 'Mobile mining',
  },
  {
    icon: <Hexagon className="h-4 w-4 text-[#6C5CE7]" />,
    label: 'No setup needed',
  },
];

export function InterlinkAppSection() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <section
      id="app"
      className="relative flex min-h-screen items-center bg-white"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-md bg-[#F3F2FF] px-3 py-1.5 text-xs font-semibold text-[#6C5CE7]">
            <span className="h-1.5 w-1.5 rounded-xs bg-[#6C5CE7]" />
            Interlink App
          </div>

          <h2 className="mb-5 text-4xl font-bold leading-[1.15] tracking-tight text-[#111827] sm:text-[42px]">
            Digital assets for everyone.
          </h2>

          <p className="mb-8 max-w-md text-sm leading-relaxed text-gray-500 sm:text-[15px]">
            Making digital asset ownership accessible to everyone.
            <br />
            InterLink never charges mining fees or sells tokens.
          </p>

          <ul className="mb-10 space-y-4">
            {features.map((item) => (
              <li
                key={item.label}
                className="flex items-center gap-3 text-sm font-medium text-[#3730A3]"
              >
                {item.icon}
                <span>{item.label}</span>
              </li>
            ))}
          </ul>

          <button className="cursor-pointer rounded-full bg-[#18181B] px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-black">
            Learn more
          </button>
        </div>

        <div className="flex items-center justify-center">
          <div className="h-px w-full max-w-md bg-gray-200/80" />
        </div>
      </div>

      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="fixed bottom-6 right-6 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#6C5CE7] text-white shadow-md transition-transform hover:scale-105 hover:bg-[#5A4BD1]"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </section>
  );
}
