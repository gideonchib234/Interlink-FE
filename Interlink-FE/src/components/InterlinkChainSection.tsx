import { useState, type ReactNode } from 'react';
import {
  ArrowLeftRight,
  ChevronDown,
  ChevronRight,
  Coins,
  Compass,
  CreditCard,
  Flame,
  Gamepad2,
  Globe,
  Headphones,
  KeyRound,
  Landmark,
  Layers,
  MapPin,
  Phone,
  Search,
  Ticket,
  UserCheck,
  Zap,
} from 'lucide-react';

type FeatureItem = {
  icon: ReactNode;
  label: string;
};

const chainFeatures: FeatureItem[] = [
  {
    icon: <Layers className="h-4 w-4 text-[#6C5CE7]" />,
    label: 'EVM compatible',
  },
  {
    icon: <Zap className="h-4 w-4 text-[#6C5CE7]" />,
    label: 'Instant settlement',
  },
  {
    icon: <Globe className="h-4 w-4 text-[#6C5CE7]" />,
    label: 'Plug into RWA',
  },
  {
    icon: <KeyRound className="h-4 w-4 text-[#6C5CE7]" />,
    label: 'Quantum resistant',
  },
];

const coreTeamApps = [
  {
    name: 'Interlink Explorer',
    bg: 'bg-indigo-100 text-indigo-600',
    icon: <Compass className="h-3.5 w-3.5" />,
  },
  {
    name: 'Bitflip',
    bg: 'bg-blue-500 text-white',
    icon: <ArrowLeftRight className="h-3.5 w-3.5" />,
  },
  {
    name: 'InterLink Name Service',
    bg: 'bg-[#635BFF] text-white',
    icon: <UserCheck className="h-3.5 w-3.5" />,
  },
  {
    name: 'Lending',
    bg: 'bg-amber-100 text-amber-600',
    icon: <Landmark className="h-3.5 w-3.5" />,
  },
];

type AppCategory = 'Hot' | 'GameFi' | 'NFT' | 'Finance';

const appCategories: AppCategory[] = ['Hot', 'GameFi', 'NFT', 'Finance'];

const thirdPartyDapps: {
  name: string;
  desc: string;
  bg: string;
  icon: ReactNode;
  categories: AppCategory[];
}[] = [
  {
    name: 'LinkersMap',
    desc: 'Community marketplace',
    bg: 'bg-sky-50 text-sky-600',
    icon: <MapPin className="h-3.5 w-3.5" />,
    categories: ['Hot', 'NFT'],
  },
  {
    name: 'Lucky Linker',
    desc: 'Try your luck to win',
    bg: 'bg-gray-900 text-amber-400',
    icon: <Ticket className="h-3.5 w-3.5" />,
    categories: ['Hot', 'GameFi'],
  },
  {
    name: 'Virtual Card',
    desc: 'Spend crypto like cash',
    bg: 'bg-indigo-600 text-white',
    icon: <CreditCard className="h-3.5 w-3.5" />,
    categories: ['Finance'],
  },
];

const tabs = ['Ecosystem', 'IBTE', 'Global'] as const;
type ChainTab = (typeof tabs)[number];

export function InterlinkChainSection() {
  const [activeTab, setActiveTab] = useState<ChainTab>('Ecosystem');
  const [activeCategory, setActiveCategory] = useState<AppCategory | 'All'>(
    'All',
  );
  const [searchQuery, setSearchQuery] = useState('');

  const filteredApps = thirdPartyDapps.filter((app) => {
    const matchesCategory =
      activeCategory === 'All' || app.categories.includes(activeCategory);
    const matchesSearch = `${app.name} ${app.desc}`
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  function showNextTab() {
    setActiveTab((currentTab) => {
      const currentIndex = tabs.indexOf(currentTab);
      return tabs[(currentIndex + 1) % tabs.length];
    });
  }

  return (
    <section id="interlink-chain" className="flex min-h-screen items-center bg-white">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="mb-6 inline-flex items-center gap-2 rounded-md bg-[#F3F2FF] px-3 py-1.5 text-xs font-semibold text-[#6C5CE7]">
            <span className="h-1.5 w-1.5 rounded-xs bg-[#6C5CE7]" />
            InterlinkChain
          </div>

          <h2 className="mb-5 text-4xl font-bold leading-[1.15] tracking-tight text-[#111827] sm:text-[42px]">
            Building the infrastructure for the next billion users.
          </h2>

          <p className="mb-8 max-w-md text-sm leading-relaxed text-gray-500 sm:text-[15px]">
            An EVM Layer 1 designed for real-world payments, tokenized assets,
            and scalable digital commerce, connecting blockchain technology
            with the global economy.
          </p>

          <ul className="mb-10 space-y-4">
            {chainFeatures.map((item) => (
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

        <div className="flex justify-center lg:col-span-6 lg:justify-end">
          <div className="relative h-[480px] w-full max-w-[440px] overflow-hidden rounded-[28px] border border-gray-100 bg-gradient-to-b from-[#F4F6FB] to-[#E6ECFA] p-6 pb-0 shadow-xs">
            <div className="relative z-20 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    aria-pressed={activeTab === tab}
                    className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold transition-all ${
                      activeTab === tab
                        ? 'bg-[#635BFF] text-white shadow-sm'
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <button
                onClick={showNextTab}
                aria-label="Next tab"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-gray-800 shadow-xs transition-transform hover:scale-105"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div
              aria-hidden="true"
              className="absolute left-10 top-24 z-0 flex h-16 w-16 -rotate-6 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-2xl font-black text-white shadow-lg"
            >
              <div className="flex h-7 w-9 items-center justify-center rounded-lg border-2 border-white text-xs">
                •••
              </div>
            </div>
            <div
              aria-hidden="true"
              className="absolute right-10 top-22 z-0 flex h-16 w-16 rotate-6 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-green-500 text-white shadow-lg"
            >
              <Phone className="h-7 w-7 fill-white" />
            </div>
            <div
              aria-hidden="true"
              className="absolute left-4 top-44 z-0 h-12 w-12 -rotate-12 rounded-xl bg-indigo-200/80 shadow-sm"
            />
            <div
              aria-hidden="true"
              className="absolute right-3 top-40 z-0 h-14 w-14 rotate-12 rounded-2xl bg-sky-400/90 shadow-md"
            />
            <div
              aria-hidden="true"
              className="absolute right-4 top-56 z-0 h-12 w-12 -rotate-6 rounded-xl bg-emerald-200/80 shadow-sm"
            />

            <div className="relative z-10 mx-auto mt-12 h-[360px] w-[250px] overflow-hidden rounded-t-[34px] border-[5px] border-b-0 border-gray-900 bg-white px-3.5 pb-5 pt-3 shadow-2xl sm:w-[285px]">
              <div className="mx-auto mb-3 h-3.5 w-16 rounded-full bg-black" />

              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-bold text-gray-900">Discover</span>
                <Headphones className="h-3.5 w-3.5 text-gray-600" />
              </div>

              {activeTab === 'Ecosystem' && (
                <>
                  <div className="mb-1 flex items-center justify-between">
                    <h3 className="text-[9px] font-semibold text-gray-900">
                      Core Team Apps
                    </h3>
                    <ChevronDown className="h-3 w-3 text-gray-400" />
                  </div>
                  <div className="mb-2 grid grid-cols-4 gap-1">
                    {coreTeamApps.map((app) => (
                      <div
                        key={app.name}
                        className="flex min-w-0 flex-col items-center gap-1 text-center"
                      >
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-lg shadow-sm ${app.bg}`}
                        >
                          {app.icon}
                        </div>
                        <span className="line-clamp-2 text-[6px] leading-tight text-gray-500">
                          {app.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {activeTab !== 'Global' && (
                <>
                  <div className="mb-1 flex items-center justify-between">
                    <h3 className="text-[9px] font-semibold text-gray-900">
                      Explore Third-Party DApps
                    </h3>
                    <ChevronDown className="h-3 w-3 text-gray-400" />
                  </div>

                  <label className="mb-1.5 flex h-6 items-center gap-1.5 rounded-full bg-gray-100 px-2.5">
                    <Search className="h-3 w-3 shrink-0 text-gray-400" />
                    <span className="sr-only">Search apps by name</span>
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(event) => setSearchQuery(event.target.value)}
                      placeholder="Search dApp by name"
                      className="min-w-0 flex-1 bg-transparent text-[8px] text-gray-700 placeholder-gray-400 outline-none"
                    />
                  </label>

                  <div className="mb-1.5 flex items-center justify-between gap-1">
                    {appCategories.map((category) => {
                      const CategoryIcon =
                        category === 'Hot'
                          ? Flame
                          : category === 'GameFi'
                            ? Gamepad2
                            : category === 'NFT'
                              ? Coins
                              : Landmark;

                      return (
                        <button
                          key={category}
                          onClick={() =>
                            setActiveCategory((currentCategory) =>
                              currentCategory === category ? 'All' : category,
                            )
                          }
                          aria-pressed={activeCategory === category}
                          className={`flex cursor-pointer items-center gap-0.5 rounded-full px-1.5 py-1 text-[7px] ${
                            activeCategory === category
                              ? 'bg-violet-100 text-[#635BFF]'
                              : 'text-gray-500 hover:bg-gray-100'
                          }`}
                        >
                          <CategoryIcon className="h-2.5 w-2.5" />
                          {category}
                        </button>
                      );
                    })}
                  </div>

                  <div className="divide-y divide-gray-100">
                    {filteredApps.length ? (
                      filteredApps.map((app) => (
                        <div
                          key={app.name}
                          className="flex items-center gap-2 py-1.5"
                        >
                          <div
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${app.bg}`}
                          >
                            {app.icon}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-[8px] font-semibold text-gray-800">
                              {app.name}
                            </p>
                            <p className="truncate text-[7px] text-gray-400">
                              {app.desc}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="py-3 text-center text-[8px] text-gray-400">
                        No apps found
                      </p>
                    )}
                  </div>
                </>
              )}

              {activeTab === 'Global' && (
                <div className="flex h-32 items-center justify-center text-center text-xs text-gray-500">
                  Discover apps from around the world.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
