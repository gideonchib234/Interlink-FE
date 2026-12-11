import { useState } from 'react';
import { ArrowLeft, Clipboard, LockKeyhole } from 'lucide-react';
import { Link } from 'react-router-dom';

export function RecoveryPhraseMockup() {
  const [showDemoNotice, setShowDemoNotice] = useState(false);

  return (
    <main className="min-h-screen bg-white font-sans text-[#17151F]">
      <div className="mx-auto min-h-screen w-full max-w-[520px] px-5 pb-8 pt-4">
        <header className="relative flex h-10 items-center justify-center">
          <Link
            to="/wt/validate"
            aria-label="Back to wallet options"
            className="absolute left-0 grid h-10 w-10 place-items-center rounded-full bg-[#F7F6FA] text-[#282638] transition-colors hover:bg-[#EFEDF5]"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-[20px] font-semibold tracking-[-0.03em]">
            Import recovery phrase
          </h1>
        </header>

        <section className="mt-10">
          <h2 className="mb-3 text-[24px] font-semibold tracking-[-0.035em]">
            Enter recovery phrase
          </h2>
          <p className="mb-6 text-[15px] leading-6 text-[#777386]">
            Please enter your 12-24 word recovery phrase below, separated by
            spaces, to restore your wallet.
          </p>

          <label htmlFor="recovery-phrase-demo" className="sr-only">
            Recovery phrase 
          </label>
          <textarea
            id="recovery-phrase-demo"
            rows={5}
            className="block h-[180px] w-full resize-none rounded-[17px] border border-[#E8E5EF] bg-white px-5 py-5 text-[16px] leading-6 text-[#777386] placeholder:text-[#B8B3C5] disabled:cursor-not-allowed"
          />

          <div className="mt-5 flex justify-end">
            <button
              type="button"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-[#EEEAF4] px-5 text-sm font-semibold text-[#9A96A5] disabled:cursor-not-allowed"
            >
              <Clipboard className="h-4 w-4" />
              Paste
            </button>
          </div>
        </section>

        <section className="mt-5">
          <h2 className="mb-3 flex items-center gap-3 text-[18px] font-semibold">
            <LockKeyhole className="h-5 w-5 text-[#F2A900]" />
            Reminder
          </h2>
          <ul className="space-y-4 text-[15px] leading-6 text-[#777386]">
            <li>
              InterLink Wallet does not store your recovery phrase. If you lose
              it, you may lose access to your assets. Store it securely.
            </li>
            <li>
              Never share a recovery phrase with anyone or enter it into an
              untrusted app or website.
            </li>
          </ul>
        </section>
        {showDemoNotice && (
          <p role="status" className="mt-4 text-sm font-medium text-[#514694]">
            Invalid Recovery phrase
          </p>
        )}
        <button
          type="button"
          onClick={() => setShowDemoNotice(true)}
          className="mt-6 h-12 w-full rounded-full bg-[#6C5CE7] text-sm font-semibold text-white transition-colors hover:bg-[#5A4BD1]"
        >
          Confirm
        </button>
      </div>
    </main>
  );
}
