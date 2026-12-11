import { ArrowRight, KeyRound, Mail, ShieldCheck } from 'lucide-react';
import { type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export function AdminLogin() {
  const navigate = useNavigate();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    navigate('/admin/dashboard');
  }

  return (
    <main className="min-h-screen bg-[#F6F7FB] p-4 font-sans text-[#17151F] sm:p-8">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-6xl overflow-hidden rounded-[28px] bg-white shadow-[0_24px_80px_rgba(29,31,56,0.12)] sm:min-h-[calc(100vh-4rem)] md:grid-cols-[1fr_1fr]">
        <section className="relative hidden flex-col justify-between overflow-hidden bg-[#17151F] p-12 text-white md:flex">
          <div className="absolute -right-32 -top-20 h-96 w-96 rounded-full bg-[#6C5CE7]/30 blur-3xl" />
          <div className="relative flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#6C5CE7]">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <span className="text-lg font-semibold">InterLink Admin</span>
          </div>
          <div className="relative max-w-md">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#B9B2FF]">
              Control center
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-[-0.04em]">
              Manage your ecosystem with clarity.
            </h1>
            <p className="mt-5 max-w-sm leading-7 text-white/65">
              Review platform activity and keep your operations organized from
              one place.
            </p>
          </div>
          <p className="relative text-xs text-white/45">
            Admin portal interface preview
          </p>
        </section>

        <section className="flex items-center justify-center px-5 py-12 sm:px-12">
          <div className="w-full max-w-[390px]">
            <div className="mb-8 flex items-center gap-3 md:hidden">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#6C5CE7] text-white">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <span className="font-semibold">InterLink Admin</span>
            </div>

            <div className="mb-8">
              <p className="mb-2 text-sm font-semibold text-[#6C5CE7]">
                ADMINISTRATOR ACCESS
              </p>
              <h2 className="text-3xl font-semibold tracking-[-0.04em]">
                Welcome back
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#777386]">
                Sign in to preview the admin dashboard.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm font-medium">Email address</span>
                <span className="flex h-12 items-center gap-3 rounded-xl border border-[#E8E6EF] px-4 focus-within:border-[#8B7FF0]">
                  <Mail className="h-[18px] w-[18px] text-[#9A96A5]" />
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="admin@example.com"
                    required
                    className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#AAA6B4]"
                  />
                </span>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium">Password</span>
                <span className="flex h-12 items-center gap-3 rounded-xl border border-[#E8E6EF] px-4 focus-within:border-[#8B7FF0]">
                  <KeyRound className="h-[18px] w-[18px] text-[#9A96A5]" />
                  <input
                    type="password"
                    name="password"
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    required
                    className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#AAA6B4]"
                  />
                </span>
              </label>

              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#6C5CE7] text-sm font-semibold text-white transition-colors hover:bg-[#5A4BD1]"
              >
                Continue to demo dashboard
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <p className="mt-5 rounded-xl bg-[#F5F3FF] px-4 py-3 text-xs leading-5 text-[#514694]">
              Demo only. Form values are not sent or saved, and this does not
              authenticate an admin.
            </p>

            <p className="mt-7 text-center text-sm text-[#777386]">
              Need admin access?{' '}
              <Link to="/admin/signup" className="font-semibold text-[#6C5CE7] hover:underline">
                Request access
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
