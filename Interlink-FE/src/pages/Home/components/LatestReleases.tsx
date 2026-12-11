export function LatestReleases() {
  return (
    <section
      id="blog"
      className="bg-white px-6 py-16 text-center text-[#111827] sm:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#EEF2FF] px-4 py-2 text-xs font-medium text-[#5364F5]">
          <span className="h-2 w-2 rounded-sm bg-[#5364F5]" />
          Blog
        </div>

        <h2 className="mb-12 text-3xl font-bold tracking-tight text-[#171A39] sm:text-4xl">
          Latest releases.
        </h2>

        <a
          href="#"
          className="group mx-auto block w-full max-w-[483px] overflow-hidden rounded-[10px] border border-gray-100 bg-white shadow-[0_12px_28px_rgba(31,41,55,0.12)] transition-transform duration-300 hover:-translate-y-1"
          aria-label="Read the New York Stock Exchange release"
        >
          <img
            src="/latest-release.png"
            alt="New York Stock Exchange release"
            className="block h-auto w-full"
          />
        </a>
      </div>
    </section>
  );
}
