import { ArrowRight, Search } from 'lucide-react';

export function PaymentRails() {
  return (
    <section id="ecosystem" className="bg-white px-6 py-20 text-center">
      <div className="mx-auto max-w-3xl">
        <div
          id="rails"
          className="relative mx-auto mb-10 w-72 rounded-3xl bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] p-5 shadow-sm sm:w-80"
        >
          <div className="rounded-2xl border border-gray-100 bg-white p-4 text-left shadow-sm">
            <div className="mb-3 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-red-400" />
              <span className="h-2 w-2 rounded-full bg-yellow-400" />
              <span className="h-2 w-2 rounded-full bg-green-400" />
            </div>
            <div className="mb-3 flex h-6 items-center rounded-md border border-gray-200/70 bg-gray-50 px-2">
              <Search className="h-3 w-3 text-gray-400" />
            </div>
            <div className="space-y-2.5">
              {[1, 2, 3, 4].map((row) => (
                <div
                  key={row}
                  className="flex items-center justify-between border-b border-gray-50 py-1.5 last:border-none"
                >
                  <div className="flex items-center gap-2">
                    <div className="h-5 w-5 rounded bg-indigo-100" />
                    <div className="h-2.5 w-16 rounded bg-gray-200" />
                  </div>
                  <div className="h-2.5 w-10 rounded bg-gray-100" />
                </div>
              ))}
            </div>
          </div>

          <div className="absolute bottom-3 right-3 rounded-md bg-[#60A5FA] px-2.5 py-1 text-xs font-bold text-white shadow">
            AI
          </div>
        </div>

        <h2 className="mx-auto mb-4 max-w-md text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
          Cash out through real payment rails.
        </h2>
        <p className="mb-3 text-sm text-gray-500">
          Whatever top-up and withdrawal partners you connect will show here.
        </p>
        <a
          href="#rails"
          className="inline-flex items-center gap-1 text-sm font-semibold text-gray-900 transition-colors hover:text-[#6C5CE7]"
        >
          See more <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
