import { ArrowLeft, Mail, ShieldCheck, UserRound } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';

export function AdminSignup() {
  const [requestAttempted, setRequestAttempted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setRequestAttempted(true);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F6F7FB] p-4 font-sans text-[#17151F] sm:p-8">
      <section className="w-full max-w-[520px] rounded-[28px] bg-white p-6 shadow-[0_24px_80px_rgba(29,31,56,0.12)] sm:p-10">
        <Link
          to="/admin/login"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#777386] hover:text-[#17151F]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to sign in
        </Link>

        <div className="mb-7 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#6C5CE7] text-white">
            <ShieldCheck className="h-6 w-6" />
          </span>
          <div>
            <p className="text-sm font-semibold">InterLink Admin</p>
            <p className="text-xs text-[#8A8696]">Access request</p>
          </div>
        </div>

        <h1 className="text-3xl font-semibold tracking-[-0.04em]">
          Request admin access
        </h1>
        <p className="mt-2 text-sm leading-6 text-[#777386]">
          Admin accounts are invite-only and require approval.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <label className="block">
            <span className="mb-2 block text-sm font-medium">Full name</span>
            <span className="flex h-12 items-center gap-3 rounded-xl border border-[#E8E6EF] px-4 focus-within:border-[#8B7FF0]">
              <UserRound className="h-[18px] w-[18px] text-[#9A96A5]" />
              <input
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Your name"
                required
                className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#AAA6B4]"
              />
            </span>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium">Work email</span>
            <span className="flex h-12 items-center gap-3 rounded-xl border border-[#E8E6EF] px-4 focus-within:border-[#8B7FF0]">
              <Mail className="h-[18px] w-[18px] text-[#9A96A5]" />
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@company.com"
                required
                className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#AAA6B4]"
              />
            </span>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium">
              Invitation code <span className="font-normal text-[#9A96A5]">(optional)</span>
            </span>
            <input
              type="text"
              name="inviteCode"
              placeholder="Enter an invitation code"
              className="h-12 w-full rounded-xl border border-[#E8E6EF] px-4 text-sm outline-none placeholder:text-[#AAA6B4] focus:border-[#8B7FF0]"
            />
          </label>

          <button
            type="submit"
            className="h-12 w-full rounded-xl bg-[#6C5CE7] text-sm font-semibold text-white transition-colors hover:bg-[#5A4BD1]"
          >
            Request access
          </button>
        </form>

        {requestAttempted && (
          <p role="status" className="mt-5 rounded-xl bg-[#F5F3FF] px-4 py-3 text-sm leading-5 text-[#514694]">
            Demo only: this request was not sent or saved. In a live system, an
            administrator would review access requests.
          </p>
        )}

        <p className="mt-6 text-xs leading-5 text-[#8A8696]">
          Demo interface only. No account is created and no form data is
          transmitted.
        </p>
      </section>
    </main>
  );
}
