export function MarketplaceHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <a href="#home" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#6C5CE7] text-lg font-bold text-white shadow-sm">
            I
          </div>
          <span className="text-xl font-bold tracking-tight text-[#1E1B4B]">
            InterLink
          </span>
        </a>

        <nav className="hidden items-center gap-9 text-sm font-medium text-gray-700 md:flex">
          <a href="#about" className="transition-colors hover:text-[#6C5CE7]">
            About
          </a>
          <a href="#ecosystem" className="transition-colors hover:text-[#6C5CE7]">
            Ecosystem
          </a>
          <a href="#blog" className="transition-colors hover:text-[#6C5CE7]">
            Blog
          </a>
          <a href="#community" className="transition-colors hover:text-[#6C5CE7]">
            Community
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="cursor-pointer rounded-full bg-[#6C5CE7] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#5A4BD1]">
            Get the app
          </button>
          <div className="hidden h-0.5 w-5 rounded-full bg-gray-800 sm:block" />
        </div>
      </div>
    </header>
  );
}
