import marketplaceImage from '../../../assets/les-taylor-marketplace.jpg';
import { Link } from 'react-router-dom';

export function MarketplaceHero() {
  return (
    <section className="relative flex min-h-[600px] w-full items-center overflow-hidden bg-gray-900">
      <img
        src={marketplaceImage}
        alt="Three Interlink community members"
        className="absolute inset-0 h-full w-full object-cover object-[center_35%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />

      <div className="absolute right-12 top-1/3 hidden items-center gap-2 rounded-full border border-white/15 bg-black/50 px-4 py-2 text-xs font-medium text-white backdrop-blur-md md:flex">
        <span className="font-bold text-gray-300">NG</span>
        <span>Shagamu, Nigeria</span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <h1 className="mb-8 text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[52px]">
            Activating Marketplace on your Interlink Wallet allows you to
            securely trade your ITG assets with other, using Interlink Escrow
            services
          </h1>

          <div className="flex flex-wrap items-center gap-4">
            <button className="cursor-pointer rounded-full bg-[#18181B] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-black">
              Download
            </button>
            <Link to="/wt/mine" className="rounded-full bg-[#6C5CE7] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#5A4BD1]">
              Activate Marketplace
            </Link>
            <Link to="/wt/validate" className="rounded-full bg-[#6C5CE7] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#5A4BD1]">
              Wallet activation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
