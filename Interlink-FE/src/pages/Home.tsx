import { MarketplaceLanding } from '../components/MarketplaceLanding';

function SocialIcon({ name }: { name: string }) {
  const icons: Record<string, string> = {
    X: 'X',
    Community: 'C',
    Telegram: 'T',
    Threads: '@',
    Medium: 'M',
    Facebook: 'f',
  };

  return <span aria-hidden="true">{icons[name]}</span>;
}

function InterLinkFooter() {
  const socialLinks = ['X', 'Community', 'Telegram', 'Threads', 'Medium', 'Facebook'];

  return (
    <footer className="relative w-full bg-[#F7F8FA] pb-10 pt-16 font-sans text-gray-800">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
        <a
          href="#blog"
          className="flex h-10 items-center gap-3 rounded-full bg-[#111827] px-8 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(17,24,39,0.12)] transition-colors hover:bg-[#1F2937]"
        >
          See more
          <span aria-hidden="true" className="text-lg leading-none">→</span>
        </a>
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-3">
          <div>
            <h3 className="mb-4 text-sm font-semibold text-gray-900">About us</h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="transition-colors hover:text-gray-800">InterLink Foundation</a></li>
              <li><a href="#" className="transition-colors hover:text-gray-800">Whitepaper</a></li>
              <li><a href="#" className="transition-colors hover:text-gray-800">Ambassador</a></li>
              <li><a href="#blog" className="transition-colors hover:text-gray-800">Blog</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-gray-900">Resource</h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="transition-colors hover:text-gray-800">Privacy Policy</a></li>
              <li><a href="#" className="transition-colors hover:text-gray-800">Terms and Conditions</a></li>
              <li><a href="#" className="transition-colors hover:text-gray-800">Cookie Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-gray-900">Address</h3>
            <p className="max-w-xs text-sm leading-relaxed text-gray-500">
              895 Dove Street, Suite 300, Newport Beach, CA 92660, USA
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pb-10">
          {socialLinks.map((name) => (
            <a
              key={name}
              href="#"
              aria-label={name}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EFF0F4] text-sm font-bold text-gray-700 transition-colors hover:bg-gray-200 hover:text-gray-900"
            >
              <SocialIcon name={name} />
            </a>
          ))}
        </div>

        <p className="text-xs text-gray-500">© 2026 InterLink. All rights reserved.</p>
      </div>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className="fixed bottom-6 right-6 flex h-11 w-11 items-center justify-center rounded-full bg-[#7367F0] text-xl text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#5E50EE]"
      >
        ↑
      </button>
    </footer>
  );
}

export function Home() {
  return (
    <>
      <MarketplaceLanding />
      <InterLinkFooter />
    </>
  );
}
