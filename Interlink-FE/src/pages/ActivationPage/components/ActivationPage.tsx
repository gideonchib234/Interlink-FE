import { useState } from 'react';
import {
  ArrowUpRight,
  Globe2,
  House,
  Network,
  Store,
  UserRound,
} from 'lucide-react';
import { Link } from 'react-router-dom';

type AppMode = 'app' | 'wallet';

export function ActivationPage() {
  const [mode, setMode] = useState<AppMode>('wallet');

  return (
    <main className="min-h-screen bg-[#F8F8FB] px-0 font-sans text-[#17151F]">
      <div className="relative mx-auto min-h-screen w-full max-w-[520px] bg-white px-5 pb-28 pt-5 sm:px-6">
        <header className="flex items-center justify-between">
          <div className="h-8 w-8 rounded-[10px] bg-[#F1EFFA]" aria-hidden="true" />

          <div className="flex h-11 w-[280px] max-w-[68%] items-center rounded-full bg-[#F1EFFA] p-1">
            <button
              type="button"
              onClick={() => setMode('app')}
              aria-pressed={mode === 'app'}
              className={`h-full flex-1 rounded-full text-sm font-medium transition-colors ${
                mode === 'app' ? 'bg-white text-[#262333] shadow-sm' : 'text-[#777386]'
              }`}
            >
              App
            </button>
            <Link
              to="/wt/validate"
              aria-current={mode === 'wallet' ? 'page' : undefined}
              className={`flex h-full flex-1 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                mode === 'wallet' ? 'bg-white text-[#17151F] shadow-sm' : 'text-[#777386]'
              }`}
            >
              Wallet
            </Link>
          </div>

          <button
            type="button"
            aria-label="Profile"
            className="grid h-9 w-9 place-items-center rounded-full bg-[#F1EFFA] text-[#AAA5BE]"
          >
            <UserRound className="h-[18px] w-[18px]" />
          </button>
        </header>

        <section className="pt-11 sm:pt-12">
          <h1 className="text-[30px] font-semibold leading-tight tracking-[-0.04em]">
            Good Morning!
          </h1>

          <article className="relative mt-14 min-h-[256px] overflow-hidden rounded-[22px] bg-[#F7F7FC] sm:mt-16">
            <div className="absolute right-3 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full bg-[#ECECF5]" />
            <div className="absolute right-9 top-1/2 grid h-[126px] w-[126px] -translate-y-1/2 place-items-center rounded-full bg-[radial-gradient(circle_at_34%_28%,#34548A,#10213D_54%,#030711_76%)] shadow-[0_8px_24px_rgba(12,21,48,0.28)]">
              <Globe2 className="h-[92px] w-[92px] text-[#6391D4]/60" strokeWidth={0.8} />
            </div>
            <span className="absolute right-[134px] top-[35px] grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-[#D9D9E5] text-[#777386]">
              <UserRound className="h-4 w-4" />
            </span>
            <span className="absolute right-[22px] top-[110px] grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-[#E4E3ED] text-[#777386]">
              <UserRound className="h-3.5 w-3.5" />
            </span>
            <span className="absolute right-[136px] bottom-[45px] grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-[#DAD9E5] text-[#777386]">
              <UserRound className="h-4 w-4" />
            </span>
            <span aria-hidden="true" className="absolute right-[55px] top-[64px] h-8 w-8 rounded-full border-2 border-white bg-gradient-to-br from-[#FFF2A5] to-[#D9A932] shadow-sm" />
            <div className="relative z-10 max-w-[270px] px-6 py-6 sm:px-7">
              <h2 className="text-[25px] font-semibold leading-[1.28] tracking-[-0.04em]">
                Mine $ITLG to Secure the Human Network!
              </h2>
              <button
                type="button"
                className="mt-8 inline-flex h-[66px] items-center gap-3 rounded-full bg-gradient-to-r from-[#FFE876] to-[#F4C94C] px-5 text-[22px] font-semibold tracking-[-0.04em] text-[#15131B] shadow-sm transition-transform hover:scale-[1.02]"
              >
                Mine $ITLG
                <ArrowUpRight className="h-6 w-6" strokeWidth={2.5} />
              </button>
            </div>
          </article>
        </section>

        <nav
          aria-label="Main navigation"
          className="fixed bottom-[18px] left-1/2 z-20 flex h-[66px] w-[min(480px,calc(100%-32px))] -translate-x-1/2 items-center justify-around rounded-full border border-[#ECEAF2] bg-white px-3 shadow-[0_8px_24px_rgba(27,22,44,0.08)]"
        >
          <button type="button" aria-label="Explore" className="grid h-11 w-11 place-items-center rounded-full text-[#39A9E8]">
            <Globe2 className="h-6 w-6" />
          </button>
          <button type="button" aria-label="Home" className="grid h-12 w-12 place-items-center rounded-full bg-[#17151F] text-white">
            <House className="h-5 w-5 fill-current" />
          </button>
          <button type="button" aria-label="Marketplace" className="grid h-11 w-11 place-items-center rounded-full text-[#17151F]">
            <Store className="h-[21px] w-[21px]" />
          </button>
          <button type="button" aria-label="Community" className="grid h-11 w-11 place-items-center rounded-full text-[#17151F]">
            <Network className="h-5 w-5" />
          </button>
        </nav>
      </div>
    </main>
  );
}
