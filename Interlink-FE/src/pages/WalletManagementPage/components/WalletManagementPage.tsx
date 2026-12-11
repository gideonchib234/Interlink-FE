import { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  LogIn,
  MoreVertical,
  Plus,
  WalletCards,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export function WalletManagementPage() {
  const [showAddWallet, setShowAddWallet] = useState(true);

  return (
    <main className="min-h-screen bg-white font-sans text-[#17151F]">
      <div className="mx-auto min-h-screen w-full max-w-[520px] px-5 pt-4">
        <header className="relative flex h-10 items-center justify-center">
          <Link
            to="/wt/mine"
            aria-label="Back to app"
            className="absolute left-0 grid h-10 w-10 place-items-center rounded-full bg-[#F7F6FA] text-[#282638] shadow-sm transition-colors hover:bg-[#EFEDF5]"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-[21px] font-semibold tracking-[-0.03em]">
            Manage Wallets
          </h1>
        </header>

        <section className="pt-8" aria-label="Wallet list">
          <div className="flex items-center justify-between">
            <h2 className="text-[23px] font-semibold tracking-[-0.03em]">
              Wallet 1
            </h2>
            <button type="button" aria-label="Next wallet" className="p-2 text-[#777386]">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-4 flex items-center gap-3 px-1">
            <div
              aria-hidden="true"
              className="grid h-12 w-12 place-items-center overflow-hidden rounded-full bg-[conic-gradient(from_25deg,#7C3AED_0_16%,#36A876_16%_32%,#6950CA_32%_48%,#2584A9_48%_64%,#8C54B9_64%_80%,#78A44D_80%)]"
            >
              <span className="h-5 w-5 rounded-full bg-[#17151F]/35" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[16px] font-semibold">Account #1</p>
              <p className="text-sm text-[#888597]">$*.**</p>
            </div>
            <button type="button" aria-label="Account options" className="grid h-9 w-9 place-items-center text-[#777386]">
              <MoreVertical className="h-5 w-5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowAddWallet(true)}
            className="mt-5 flex w-full items-center gap-3 px-1 text-left text-[#666176] transition-colors hover:text-[#17151F]"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[#F2F0F7]">
              <Plus className="h-5 w-5" />
            </span>
            <span className="text-[16px] font-medium">Add Account</span>
          </button>
        </section>
      </div>

      {showAddWallet && (
        <>
          <button
            type="button"
            aria-label="Close wallet options"
            onClick={() => setShowAddWallet(false)}
            className="fixed inset-0 z-30 w-full bg-[#17151F]/35"
          />
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-wallet-title"
            className="fixed bottom-0 left-1/2 z-40 w-full max-w-[520px] -translate-x-1/2 rounded-t-[28px] bg-white px-5 pb-8 pt-6 shadow-[0_-8px_32px_rgba(27,22,44,0.12)]"
          >
            <div className="mx-auto mb-5 h-1 w-11 rounded-full bg-[#EBE9F1]" />
            <div className="mb-5 flex items-center justify-between">
              <h2 id="add-wallet-title" className="text-[22px] font-semibold tracking-[-0.035em]">
                Add or Import Wallet
              </h2>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setShowAddWallet(false)}
                className="grid h-9 w-9 place-items-center rounded-full border border-[#ECEAF2] text-[#262333] transition-colors hover:bg-[#F7F6FA]"
              >
                <X className="h-[18px] w-[18px]" />
              </button>
            </div>

            <div className="space-y-3">
              <Link
                to="/wt/wallet"
                className="flex h-[76px] w-full items-center gap-3 rounded-[18px] bg-[#F7F6FA] px-4 text-left transition-colors hover:bg-[#F0EEF6]"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#17151F] text-white">
                  <WalletCards className="h-[19px] w-[19px]" />
                </span>
                <span className="flex-1 text-[16px] font-semibold">Create new wallet</span>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-[#EAE8F0] text-[#777386]">
                  <LogIn className="h-[17px] w-[17px]" />
                </span>
              </Link>
              <Link
                to="/wt/wallet"
                className="flex h-[76px] w-full items-center gap-3 rounded-[18px] bg-[#F7F6FA] px-4 text-left transition-colors hover:bg-[#F0EEF6]"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#17151F] text-white">
                  <WalletCards className="h-[19px] w-[19px]" />
                </span>
                <span className="flex-1 text-[16px] font-semibold">Import existing wallet</span>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-[#EAE8F0] text-[#777386]">
                  <LogIn className="h-[17px] w-[17px]" />
                </span>
              </Link>
            </div>
          </section>
        </>
      )}
    </main>
  );
}
