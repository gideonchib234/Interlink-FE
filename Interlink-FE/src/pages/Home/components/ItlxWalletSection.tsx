import { useState, type ReactNode } from 'react';
import {
  ArrowUp,
  Battery,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  RefreshCw,
  ShieldCheck,
  Wifi,
  Zap,
} from 'lucide-react';

type FeatureItem = {
  icon: ReactNode;
  label: string;
};

const walletFeatures: FeatureItem[] = [
  {
    icon: <CreditCard className="h-4 w-4 text-[#6C5CE7]" />,
    label: 'Spend crypto like cash',
  },
  {
    icon: <Zap className="h-4 w-4 text-[#6C5CE7]" />,
    label: 'Instant transfer',
  },
  {
    icon: <RefreshCw className="h-4 w-4 text-[#6C5CE7]" />,
    label: 'Automated earnings',
  },
  {
    icon: <ShieldCheck className="h-4 w-4 text-[#6C5CE7]" />,
    label: 'Unparalleled security',
  },
];

type WalletTab = 'exchange' | 'card';

export function ItlxWalletSection() {
  const [activeTab, setActiveTab] = useState<WalletTab>('exchange');

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function toggleTab() {
    setActiveTab((currentTab) =>
      currentTab === 'exchange' ? 'card' : 'exchange',
    );
  }

  return (
    <section
      id="wallet"
      className="relative flex min-h-screen items-center bg-white"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="mb-6 inline-flex items-center gap-2 rounded-md bg-[#F3F2FF] px-3 py-1.5 text-xs font-semibold text-[#6C5CE7]">
            <span className="h-1.5 w-1.5 rounded-xs bg-[#6C5CE7]" />
            ITLX Wallet
          </div>

          <h2 className="mb-5 text-4xl font-bold leading-[1.15] tracking-tight text-[#111827] sm:text-[42px]">
            Crypto made simple, secure, and seamless.
          </h2>

          <p className="mb-8 max-w-md text-sm leading-relaxed text-gray-500 sm:text-[15px]">
            A non-custodial wallet to store assets, manage payments, and
            interact with the InterLink ecosystem.
          </p>

          <ul className="mb-9 space-y-4">
            {walletFeatures.map((item) => (
              <li
                key={item.label}
                className="flex items-center gap-3 text-sm font-medium text-[#3730A3]"
              >
                {item.icon}
                <span>{item.label}</span>
              </li>
            ))}
          </ul>

          <button className="mb-8 cursor-pointer rounded-full bg-[#18181B] px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-black">
            Learn more
          </button>

          <div className="flex items-center gap-3.5 pt-2">
            <div className="flex h-12 w-10 flex-col justify-between rounded-lg border border-indigo-200/70 bg-gradient-to-br from-indigo-100 to-purple-200 p-1 shadow-2xs">
              <div className="h-1.5 w-full rounded-xs bg-white/80" />
              <div className="h-4 w-2/3 self-center rounded-xs bg-[#6C5CE7]/80" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">
                Explore wallet
              </p>
              <a
                href="#demo"
                className="text-xs text-gray-400 transition-colors hover:text-[#6C5CE7]"
              >
                Watch the demo
              </a>
            </div>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-6 lg:justify-end">
          <div className="relative w-full max-w-[440px] overflow-hidden rounded-[28px] bg-gradient-to-br from-[#8B93F8] via-[#9EA6FA] to-[#B7BEFC] p-6 pb-0 shadow-sm">
            <div className="relative z-20 mb-6 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('exchange')}
                  aria-pressed={activeTab === 'exchange'}
                  className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold transition-all ${
                    activeTab === 'exchange'
                      ? 'bg-[#635BFF] text-white shadow-sm'
                      : 'bg-white/25 text-white hover:bg-white/35'
                  }`}
                >
                  Token exchange
                </button>
                <button
                  onClick={() => setActiveTab('card')}
                  aria-pressed={activeTab === 'card'}
                  className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold transition-all ${
                    activeTab === 'card'
                      ? 'bg-[#635BFF] text-white shadow-sm'
                      : 'bg-white/25 text-white hover:bg-white/35'
                  }`}
                >
                  Card
                </button>
              </div>

              <button
                onClick={toggleTab}
                aria-label="Next tab"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-gray-800 shadow-xs transition-transform hover:scale-105"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div
              aria-hidden="true"
              className="absolute left-3 top-28 hidden select-none grid-cols-4 gap-1 font-mono text-[8px] text-white/40 sm:grid"
            >
              {Array.from({ length: 48 }, (_, index) => (
                <span key={index}>{index % 3 === 0 ? 'B' : '0'}</span>
              ))}
            </div>

            <div className="relative z-10 mx-auto h-[370px] w-[250px] sm:w-[270px]">
              <div className="absolute left-1/2 top-0 w-[250px] origin-top -translate-x-1/2 scale-[0.8] rounded-t-[34px] border-[5px] border-white/80 bg-white px-3.5 pb-6 pt-2.5 shadow-xl sm:w-[270px]">
              <div className="mb-2 flex items-center justify-between px-1 text-[10px] font-semibold text-gray-900">
                <span>9:41</span>
                <div className="h-3.5 w-16 rounded-full bg-black" />
                <div className="flex items-center gap-1">
                  <Wifi className="h-2.5 w-2.5" />
                  <Battery className="h-3 w-3" />
                </div>
              </div>

              <div className="mb-2.5 flex items-center justify-between border-b border-gray-100 pb-2 text-[10px] text-gray-400">
                <ChevronLeft className="h-3.5 w-3.5 text-gray-700" />
                <div className="flex items-center gap-4">
                  <span>Swap</span>
                  <span className="border-b-2 border-[#635BFF] pb-0.5 font-bold text-gray-900">
                    Perp
                  </span>
                </div>
                <span className="w-3" />
              </div>

              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-bold text-gray-900">Trading</span>
                <span className="rounded-md bg-[#635BFF] px-2 py-0.5 text-[9px] font-semibold text-white">
                  $20,547.7201
                </span>
              </div>

              <div className="mb-2.5 flex items-center justify-between rounded-lg bg-gray-50 p-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-green-600 text-[8px] font-bold text-white">
                    N
                  </span>
                  <div>
                    <span className="text-[10px] font-semibold text-gray-900">
                      NATIVE/USDC
                    </span>
                    <p className="text-[9px] text-gray-400">Perpetual</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    aria-label="Increase position"
                    className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-[#EDEBFF] text-[#635BFF] shadow-xs transition-transform hover:scale-105"
                  >
                    <ArrowUp className="h-3 w-3" />
                  </button>
                  <button
                    aria-label="Open position details"
                    className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-[#EDEBFF] text-[#635BFF] shadow-xs transition-transform hover:scale-105"
                  >
                    <ChevronRight className="h-3 w-3" />
                  </button>
                </div>
              </div>

              <div className="mb-2 flex items-start justify-between">
                <div>
                  <p className="text-[8px] text-gray-400">NATIVE price</p>
                  <p className="text-sm font-bold text-gray-900">$180.77</p>
                  <p className="text-[8px] font-semibold text-emerald-500">
                    +1.02% today
                  </p>
                </div>
                <div className="text-right text-[8px] leading-4 text-gray-400">
                  <p>24h high <span className="text-gray-700">$184.20</span></p>
                  <p>24h low <span className="text-gray-700">$176.08</span></p>
                </div>
              </div>

              <div className="mb-1 rounded-lg bg-[#F8F8FC] px-1 pt-2">
                <svg
                  viewBox="0 0 240 86"
                  className="h-[86px] w-full"
                  role="img"
                  aria-label="NATIVE price chart trending upward"
                >
                  <defs>
                    <linearGradient id="walletChartFill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#635BFF" stopOpacity=".22" />
                      <stop offset="100%" stopColor="#635BFF" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 64 C16 58 20 68 35 55 S57 45 70 52 S90 38 105 44 S128 28 142 37 S160 25 174 31 S197 12 211 21 S229 10 240 7 V86 H0Z"
                    fill="url(#walletChartFill)"
                  />
                  <path
                    d="M0 64 C16 58 20 68 35 55 S57 45 70 52 S90 38 105 44 S128 28 142 37 S160 25 174 31 S197 12 211 21 S229 10 240 7"
                    fill="none"
                    stroke="#635BFF"
                    strokeWidth="2"
                  />
                </svg>
                <div className="flex justify-between px-1 pb-1 text-[7px] text-gray-400">
                  <span>09:00</span>
                  <span>12:00</span>
                  <span>15:00</span>
                  <span>18:00</span>
                </div>
              </div>

              <div className="mb-2 flex items-center justify-between text-[7px] text-gray-400">
                <span>Funding rate <strong className="text-gray-700">0.010%</strong></span>
                <span>Next funding <strong className="text-gray-700">02:14:38</strong></span>
              </div>

              <div className="mb-2 grid grid-cols-2 gap-1.5">
                <div className="rounded-md border border-gray-100 px-2 py-1.5">
                  <p className="text-[7px] text-gray-400">Order type</p>
                  <p className="flex items-center justify-between text-[8px] font-semibold text-gray-800">
                    Market order <span>⌄</span>
                  </p>
                </div>
                <div className="rounded-md border border-gray-100 px-2 py-1.5">
                  <p className="text-[7px] text-gray-400">Leverage</p>
                  <p className="flex items-center justify-between text-[8px] font-semibold text-gray-800">
                    Cross 10x <span>⌄</span>
                  </p>
                </div>
                <div className="col-span-2 flex items-center justify-between rounded-md border border-gray-100 px-2 py-1.5">
                  <span className="text-[7px] text-gray-400">Amount</span>
                  <span className="text-[8px] font-semibold text-gray-800">0.00 USDC</span>
                </div>
              </div>

              <div className="mb-2 grid grid-cols-2 gap-1.5">
                <button className="rounded-md bg-emerald-500 py-1.5 text-[8px] font-bold text-white">
                  Buy / Long
                </button>
                <button className="rounded-md bg-rose-500 py-1.5 text-[8px] font-bold text-white">
                  Sell / Short
                </button>
              </div>

              <div className="flex justify-between border-t border-gray-100 pt-1.5 text-[7px] text-gray-400">
                <span>Markets</span>
                <span className="font-semibold text-[#635BFF]">Trade</span>
                <span>Assets</span>
                <span>Profile</span>
              </div>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="absolute bottom-3 right-2 z-0 flex items-end gap-1"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full border border-white/60 bg-gradient-to-br from-pink-300 to-violet-600 text-sm font-bold text-white shadow-lg">
                Ξ
              </span>
              <span className="grid h-12 w-12 place-items-center rounded-full border border-white/60 bg-gradient-to-br from-cyan-300 to-blue-700 text-sm font-bold text-white shadow-lg">
                ◈
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-full border border-white/60 bg-gradient-to-br from-purple-300 to-indigo-700 text-xs font-bold text-white shadow-lg">
                ₿
              </span>
            </div>

            <div className="absolute bottom-16 left-2 z-30 w-44 rounded-xl border border-[#E8E6FF] bg-white/95 p-2.5 text-left shadow-lg backdrop-blur">
              <div className="mb-2 flex items-center justify-between text-[8px] text-gray-400">
                <span>From · Ethereum</span>
                <span>⌄</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-gray-50 px-2 py-1.5">
                <span className="text-sm font-semibold text-gray-800">0</span>
                <span className="flex items-center gap-1 text-[9px] font-semibold text-gray-700">
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-violet-600 text-[8px] text-white">S</span>
                  SOL
                </span>
              </div>
              <div className="my-1.5 flex justify-center">
                <span className="grid h-5 w-5 place-items-center rounded-full border border-gray-100 bg-white text-[10px] text-[#635BFF] shadow-sm">↓</span>
              </div>
              <div className="mb-1 flex items-center justify-between text-[8px] text-gray-400">
                <span>To · Ethereum</span>
                <span>⌄</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-gray-50 px-2 py-1.5">
                <span className="text-sm font-semibold text-gray-800">0</span>
                <span className="flex items-center gap-1 text-[9px] font-semibold text-gray-700">
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-blue-500 text-[8px] text-white">$</span>
                  USDC
                </span>
              </div>
            </div>
          </div>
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
