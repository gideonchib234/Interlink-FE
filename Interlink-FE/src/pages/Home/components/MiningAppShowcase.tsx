import miningAppShowcaseImage from '../../../assets/mining-app-showcase.png';

export function MiningAppShowcase() {
  return (
    <section aria-label="InterLink mobile mining app" className="bg-white">
      <img
        src={miningAppShowcaseImage}
        alt="A member viewing the InterLink mining app on a phone"
        className="mx-auto block h-auto w-full max-w-[1440px]"
      />
    </section>
  );
}
