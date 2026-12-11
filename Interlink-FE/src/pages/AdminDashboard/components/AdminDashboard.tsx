import { useState } from 'react';
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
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
    <main className="min-h-screen bg-[#F6F7FB] font-sans text-[#17151F]">
      <div className="flex min-h-screen">
        <aside className="hidden w-[250px] shrink-0 flex-col border-r border-[#ECEAF2] bg-white px-5 py-6 lg:flex">
          <div className="mb-10 flex items-center gap-3 px-2">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#6C5CE7] text-white">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold">InterLink</p>
              <p className="text-xs text-[#8A8696]">Admin console</p>
            </div>
          </div>

          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A19DAD]">
            Workspace
          </p>
          <nav aria-label="Admin navigation" className="space-y-1">
            {navigation.map(({ label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveSection(label)}
                aria-current={activeSection === label ? 'page' : undefined}
                className={`flex h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-medium transition-colors ${
                  activeSection === label
                    ? 'bg-[#F1EFFF] text-[#5D50D8]'
                    : 'text-[#777386] hover:bg-[#F8F7FB] hover:text-[#17151F]'
                }`}
              >
                <Icon className="h-[18px] w-[18px]" />
                {label}
              </button>
            ))}
          </nav>

          <div className="mt-auto rounded-2xl bg-[#F7F6FA] p-4">
            <p className="text-sm font-semibold">Need help?</p>
            <p className="mt-1 text-xs leading-5 text-[#8A8696]">
              Contact your system administrator for access support.
            </p>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="flex h-[72px] items-center justify-between border-b border-[#ECEAF2] bg-white px-5 sm:px-8">
            <div>
              <p className="text-xs text-[#8A8696]">Admin / {activeSection}</p>
              <h1 className="mt-0.5 text-lg font-semibold">{activeSection}</h1>
            </div>
            <div className="flex items-center gap-3">
              <label className="hidden h-10 w-56 items-center gap-2 rounded-xl bg-[#F7F6FA] px-3 sm:flex">
                <Search className="h-4 w-4 text-[#9A96A5]" />
                <span className="sr-only">Search demo dashboard</span>
                <input
                  type="search"
                  placeholder="Search"
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#AAA6B4]"
                />
              </label>
              <button type="button" aria-label="Notifications" className="grid h-10 w-10 place-items-center rounded-xl text-[#777386] hover:bg-[#F7F6FA]">
                <Bell className="h-[18px] w-[18px]" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/admin/login')}
                className="flex h-10 items-center gap-2 rounded-xl border border-[#E8E6EF] px-3 text-sm font-medium text-[#5D586B] hover:bg-[#F7F6FA]"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Exit demo</span>
              </button>
            </div>
          </header>

          <div className="mx-auto max-w-[1440px] px-5 py-6 sm:px-8 sm:py-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold tracking-[-0.035em]">Good morning, Admin</h2>
                <p className="mt-1 text-sm text-[#8A8696]">Here is a snapshot of your platform.</p>
              </div>
              <span className="rounded-full bg-[#F1EFFF] px-3 py-1.5 text-xs font-semibold text-[#5D50D8]">
                Demo data
              </span>
            </div>

            <div className="mb-6 rounded-xl border border-[#EAE5FF] bg-[#F8F6FF] px-4 py-3 text-sm leading-5 text-[#514694]">
              Prototype dashboard. This page is not protected by authentication and displays sample data only.
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {metrics.map(({ label, value, change, icon: Icon, positive }) => (
                <article key={label} className="rounded-2xl border border-[#ECEAF2] bg-white p-5 shadow-[0_2px_8px_rgba(28,24,44,0.03)]">
                  <div className="flex items-start justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#F1EFFF] text-[#6C5CE7]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className={`inline-flex items-center gap-1 text-xs font-semibold ${positive ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {positive ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
                      {change}
                    </span>
                  </div>
                  <p className="mt-5 text-sm text-[#8A8696]">{label}</p>
                  <p className="mt-1 text-[26px] font-semibold tracking-[-0.04em]">{value}</p>
                </article>
              ))}
            </div>

            <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
              <section className="rounded-2xl border border-[#ECEAF2] bg-white p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Platform activity</h3>
                    <p className="mt-1 text-xs text-[#8A8696]">Sample activity over the last 7 days</p>
                  </div>
                  <span className="rounded-lg bg-[#F7F6FA] px-3 py-2 text-xs font-medium text-[#777386]">Last 7 days</span>
                </div>
                <div role="img" aria-label="Sample activity chart, increasing across seven days" className="mt-8 flex h-48 items-end gap-3 border-b border-l border-[#ECEAF2] px-3">
                  {[34, 48, 42, 63, 54, 76, 68, 88, 72, 96, 80, 100].map((height, index) => (
                    <div key={index} className="flex h-full flex-1 items-end">
                      <div className="w-full rounded-t-md bg-gradient-to-t from-[#6C5CE7] to-[#B7ADFF]" style={{ height: `${height}%` }} />
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex justify-between text-[11px] text-[#A19DAD]">
                  <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                </div>
              </section>

              <section className="rounded-2xl border border-[#ECEAF2] bg-white p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Recent activity</h3>
                    <p className="mt-1 text-xs text-[#8A8696]">Sample events</p>
                  </div>
                  <Activity className="h-5 w-5 text-[#8A8696]" />
                </div>
                <div className="space-y-5">
                  {activityItems.map((item) => (
                    <div key={item.title} className="flex items-start gap-3">
                      <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#8B7FF0]" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium">{item.title}</p>
                        <p className="mt-1 text-xs text-[#8A8696]">{item.detail}</p>
                      </div>
                      <span className={`text-[11px] font-medium ${item.status === 'Pending' ? 'text-amber-600' : 'text-emerald-600'}`}>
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
