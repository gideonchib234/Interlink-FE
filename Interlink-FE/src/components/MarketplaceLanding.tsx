import { InstitutionalCredibility } from './InstitutionalCredibility';
import { InterlinkChainSection } from './InterlinkChainSection';
import { InterlinkAppSection } from './InterlinkAppSection';
import { DownloadHeroSection } from './DownloadHeroSection';
import { MiningAppShowcase } from './MiningAppShowcase';
import { ItlxWalletSection } from './ItlxWalletSection';
import { MarketplaceHeader } from './MarketplaceHeader';
import { MarketplaceHero } from './MarketplaceHero';
import { PaymentRails } from './PaymentRails';

export function MarketplaceLanding() {
  return (
    <div
      id="home"
      className="min-h-screen bg-white font-sans text-[#111827] antialiased selection:bg-[#6C5CE7] selection:text-white"
    >
      <MarketplaceHeader />
      <main>
        <MarketplaceHero />
        <InstitutionalCredibility />
        <PaymentRails />
        <InterlinkAppSection />
        <ItlxWalletSection />
        <InterlinkChainSection />
        <DownloadHeroSection />
        <MiningAppShowcase />
      </main>
    </div>
  );
}
