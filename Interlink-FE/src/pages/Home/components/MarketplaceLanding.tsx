import { InstitutionalCredibility } from './InstitutionalCredibility';
import { InterlinkChainSection } from './InterlinkChainSection';
import { InterlinkAppSection } from './InterlinkAppSection';
import { DownloadHeroSection } from './DownloadHeroSection';
import { MiningAppShowcase } from './MiningAppShowcase';
import { ItlxWalletSection } from './ItlxWalletSection';
import { MarketplaceHeader } from './MarketplaceHeader';
import { MarketplaceHero } from './MarketplaceHero';
import { LatestReleases } from './LatestReleases';
import { HomeHighlightsCarousel } from './HomeHighlightsCarousel';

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
        <HomeHighlightsCarousel />
        <InterlinkAppSection />
        <ItlxWalletSection />
        <InterlinkChainSection />
        <DownloadHeroSection />
        <MiningAppShowcase />
        <LatestReleases />
      </main>
    </div>
  );
}
