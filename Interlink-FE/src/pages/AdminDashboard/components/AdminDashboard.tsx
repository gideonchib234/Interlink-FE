import { useState } from 'react';
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  CalendarDays,
  ChevronDown,
  CircleDollarSign,
  LayoutDashboard,
  LogOut,
  Search,
  ShieldCheck,
  ShoppingBag,
  Users,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const navigation = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Members', icon: Users },
  { label: 'Transactions', icon: CircleDollarSign },
  { label: 'Marketplace', icon: ShoppingBag },
  { label: 'Security', icon: ShieldCheck },
];

const metrics = [
  { label: 'Total members', value: '24,892', change: '+8.2%', icon: Users, positive: true },
  { label: 'Transactions', value: '8,421', change: '+12.4%', icon: Activity, positive: true },
  { label: 'Marketplace volume', value: '$128,430', change: '+5.7%', icon: ShoppingBag, positive: true },
  { label: 'Pending reviews', value: '18', change: '-2.1%', icon: ShieldCheck, positive: false },
];

const activityItems = [
  { title: 'New member registration', detail: 'Member #24892 · 4 min ago', status: 'Completed' },
  { title: 'Marketplace order processed', detail: 'Order #IL-90214 · 18 min ago', status: 'Completed' },
  { title: 'Access request received', detail: 'Admin review · 36 min ago', status: 'Pending' },
];

export function AdminDashboard() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('Overview');

  return (
    <main className="min-h-screen bg-[#F5F6FA] font-sans text-[#17151F]">
      <div className="min-h-screen lg:flex">
        <aside className="hidden w-[252px] shrink-0 flex-col border-r border-[#ECEAF2] bg-white px-5 py-6 lg:flex">
          <div className="mb-9 flex items-center gap-3 px-2">
            <span className="grid h-10 w-10 place-items-center rounded-[14px] bg-[#6C5CE7] text-white shadow-[0_8px_18px_rgba(108,92,231,0.28)]">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold tracking-tight">InterLink</p>
              <p className="text-[11px] text-[#8A8696]">ADMIN CONSOLE</p>
            </div>
          </div>

          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A19DAD]">Workspace</p>
          <nav aria-label="Admin navigation" className="space-y-1.5">
            {navigation.map(({ label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveSection(label)}
                aria-current={activeSection === label ? 'page' : undefined}
                className={`group flex h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-medium transition-all ${
                  activeSection === label
                    ? 'bg-[#F1EFFF] text-[#5D50D8] shadow-[inset_3px_0_0_#6C5CE7]'
                    : 'text-[#777386] hover:bg-[#F8F7FB] hover:text-[#17151F]'
                }`}
              >
                <Icon className="h-[18px] w-[18px]" />
                {label}
              </button>
            ))}
          </nav>

          <div className="mt-auto rounded-2xl bg-[#F7F6FA] p-4">
            <div className="mb-3 flex items-center gap-2 text-[#6C5CE7]">
              <Activity className="h-4 w-4" />
              <p className="text-xs font-semibold">System status</p>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#777386]">All systems</span>
              <span className="flex items-center gap-1.5 font-medium text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Operational
              </span>
            </div>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-[#ECEAF2] bg-white/95 px-5 backdrop-blur-md sm:px-8">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#6C5CE7] text-white lg:hidden">
                <ShieldCheck className="h-[18px] w-[18px]" />
              </span>
              <div>
                <p className="text-[11px] text-[#8A8696]">Admin / {activeSection}</p>
                <h1 className="mt-0.5 text-base font-semibold">{activeSection}</h1>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <label className="hidden h-10 w-56 items-center gap-2 rounded-xl border border-[#EEEAF4] bg-[#FAFAFC] px-3 md:flex">
                <Search className="h-4 w-4 shrink-0 text-[#9A96A5]" />
                <span className="sr-only">Search demo dashboard</span>
                <input
                  type="search"
                  placeholder="Search"
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#AAA6B4]"
                />
              </label>
              <button type="button" aria-label="Choose date range" className="hidden h-10 items-center gap-2 rounded-xl border border-[#EEEAF4] px-3 text-xs font-medium text-[#686477] sm:flex">
                <CalendarDays className="h-4 w-4 text-[#8A8696]" />
                Last 30 days
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              <button type="button" aria-label="Notifications" className="relative grid h-10 w-10 place-items-center rounded-xl text-[#777386] hover:bg-[#F7F6FA]">
                <Bell className="h-[18px] w-[18px]" />
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#6C5CE7]" />
              </button>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#EAE7FF] text-xs font-bold text-[#5D50D8]">AD</span>
              <button
                type="button"
                onClick={() => navigate('/admin/login')}
                aria-label="Exit demo"
                className="grid h-10 w-10 place-items-center rounded-xl border border-[#E8E6EF] text-[#5D586B] hover:bg-[#F7F6FA]"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </header>

          <nav aria-label="Admin navigation" className="flex gap-1 overflow-x-auto border-b border-[#ECEAF2] bg-white px-4 py-2 lg:hidden">
            {navigation.map(({ label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveSection(label)}
                aria-current={activeSection === label ? 'page' : undefined}
                className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
                  activeSection === label ? 'bg-[#F1EFFF] text-[#5D50D8]' : 'text-[#777386]'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </nav>

          <div className="mx-auto max-w-[1480px] px-4 py-5 sm:px-7 sm:py-7 xl:px-10">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.13em] text-[#8179D5]">Overview</p>
                <h2 className="text-[26px] font-semibold leading-tight tracking-[-0.045em] sm:text-[30px]">Good morning, Admin</h2>
                <p className="mt-1.5 text-sm text-[#858194]">Here&apos;s what&apos;s happening across your platform.</p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E9E5FF] bg-white px-3 py-1.5 text-xs font-semibold text-[#5D50D8] shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#6C5CE7]" />
                Demo data
              </span>
            </div>

            <div className="mb-5 flex items-start gap-3 rounded-2xl border border-[#E8E3FF] bg-[#F8F6FF] px-4 py-3.5 text-xs leading-5 text-[#514694] sm:items-center">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0" />
              <p><strong className="font-semibold">Prototype dashboard.</strong> Not protected by authentication; all displayed data is sample data.</p>
            </div>

            <section className="relative mb-5 overflow-hidden rounded-[24px] bg-gradient-to-r from-[#242044] via-[#342D6A] to-[#5549B6] px-5 py-6 text-white shadow-[0_14px_38px_rgba(57,47,135,0.18)] sm:px-7 sm:py-7">
              <div className="absolute -right-8 -top-20 h-56 w-56 rounded-full border border-white/10" />
              <div className="absolute -right-2 -top-14 h-44 w-44 rounded-full border border-white/10" />
              <div className="relative flex flex-wrap items-end justify-between gap-5">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C9C4FF]">Platform overview</p>
                  <p className="max-w-xl text-xl font-semibold leading-snug tracking-[-0.025em] sm:text-2xl">Your community is growing steadily.</p>
                  <p className="mt-2 text-sm text-white/65">Review member activity, marketplace performance, and outstanding requests.</p>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-white/90 backdrop-blur-sm">
                  <Activity className="h-4 w-4 text-[#C9C4FF]" />
                  Platform status
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                </div>
              </div>
            </section>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {metrics.map(({ label, value, change, icon: Icon, positive }) => (
                <article key={label} className="rounded-[20px] border border-[#ECEAF2] bg-white p-5 shadow-[0_3px_12px_rgba(28,24,44,0.035)] transition-shadow hover:shadow-[0_8px_24px_rgba(28,24,44,0.07)]">
                  <div className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-[14px] bg-[#F1EFFF] text-[#6C5CE7]">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-semibold ${positive ? 'bg-[#EAF8F0] text-emerald-700' : 'bg-[#FFF6E7] text-amber-700'}`}>
                      {positive ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
                      {change}
                    </span>
                  </div>
                  <p className="mt-5 text-xs font-medium text-[#858194]">{label}</p>
                  <p className="mt-1 text-[27px] font-semibold tracking-[-0.045em]">{value}</p>
                  <p className="mt-2 text-[11px] text-[#A19DAD]">vs. previous 30 days</p>
                </article>
              ))}
            </div>

            <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.45fr)_minmax(320px,0.85fr)]">
              <section className="rounded-[22px] border border-[#ECEAF2] bg-white p-5 shadow-[0_3px_12px_rgba(28,24,44,0.035)] sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold tracking-tight">Platform activity</h3>
                    <p className="mt-1 text-xs text-[#8A8696]">Sample transactions across the last 7 days</p>
                  </div>
                  <span className="rounded-lg bg-[#F7F6FA] px-3 py-2 text-xs font-medium text-[#777386]">Weekly</span>
                </div>
                <div className="relative mt-7 h-[210px]">
                  <div aria-hidden="true" className="absolute inset-0 flex flex-col justify-between pb-1">
                    {[0, 1, 2, 3].map((line) => <span key={line} className="border-t border-dashed border-[#EEEAF4]" />)}
                  </div>
                  <div role="img" aria-label="Sample activity chart, increasing across seven days" className="relative flex h-full items-end gap-2 px-2 sm:gap-3 sm:px-3">
                    {[34, 48, 42, 63, 54, 76, 68, 88, 72, 96, 80, 100].map((height, index) => (
                      <div key={index} className="flex h-full flex-1 items-end">
                        <div className="w-full rounded-t-md bg-gradient-to-t from-[#6C5CE7] to-[#B7ADFF] opacity-90 transition-opacity hover:opacity-100" style={{ height: `${height * 0.88}%` }} />
                      </div>
                    ))}
                  </div>
                  <div aria-hidden="true" className="absolute -left-1 top-0 flex h-full flex-col justify-between pb-1 text-[10px] text-[#A19DAD]">
                    <span>100</span><span>75</span><span>50</span><span>25</span>
                  </div>
                </div>
                <div className="mt-3 flex justify-between pl-6 text-[10px] font-medium text-[#A19DAD] sm:text-[11px]">
                  <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                </div>
              </section>

              <section className="rounded-[22px] border border-[#ECEAF2] bg-white p-5 shadow-[0_3px_12px_rgba(28,24,44,0.035)] sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold tracking-tight">Recent activity</h3>
                    <p className="mt-1 text-xs text-[#8A8696]">Latest sample events</p>
                  </div>
                  <button type="button" aria-label="Activity options" className="grid h-8 w-8 place-items-center rounded-lg text-[#8A8696] hover:bg-[#F7F6FA]">
                    <Activity className="h-4 w-4" />
                  </button>
                </div>
                <div className="space-y-0">
                  {activityItems.map((item, index) => (
                    <div key={item.title} className={`flex items-start gap-3 py-4 ${index < activityItems.length - 1 ? 'border-b border-[#F0EEF4]' : ''}`}>
                      <span className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl ${item.status === 'Pending' ? 'bg-[#FFF6E7] text-amber-700' : 'bg-[#EEF9F3] text-emerald-700'}`}>
                        {item.status === 'Pending' ? <ShieldCheck className="h-4 w-4" /> : <Activity className="h-4 w-4" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] font-semibold leading-5">{item.title}</p>
                        <p className="mt-1 text-[11px] leading-4 text-[#8A8696]">{item.detail}</p>
                      </div>
                      <span className={`mt-1 shrink-0 rounded-full px-2 py-1 text-[10px] font-semibold ${item.status === 'Pending' ? 'bg-[#FFF6E7] text-amber-700' : 'bg-[#EEF9F3] text-emerald-700'}`}>
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
