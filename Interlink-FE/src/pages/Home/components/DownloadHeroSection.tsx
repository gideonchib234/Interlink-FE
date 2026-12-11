import appleLogo from '../../../assets/apple-logo.png';
import googlePlayLogo from '../../../assets/google-play.png';
import apkPureLogo from '../../../assets/apkpure-logo.png';

const downloadOptions: { label: string; image: string }[] = [
  { label: 'Apple store', image: appleLogo },
  { label: 'Google Play', image: googlePlayLogo },
  { label: 'APK Pure', image: apkPureLogo },
];

export function DownloadHeroSection() {
  return (
    <section className="bg-[#FBFAFF] px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#F0EDFF] px-3.5 py-1.5 text-xs font-semibold text-[#6C5CE7]">
          <span className="h-2 w-2 rounded-sm bg-[#6C5CE7]" />
          Get started
        </span>

        <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight text-[#171522] sm:text-5xl lg:text-[52px]">
          Start earning digital asset
          <br />
          for free today.
        </h2>

        <p className="mt-6 max-w-xl text-sm leading-relaxed text-gray-500 sm:text-base">
          Mining is free and secure with InterLink. Join the network using an
          invite code from a member.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {downloadOptions.map(({ label, image }) => (
            <a
              key={label}
              href="#wallet"
              className="inline-flex min-w-[142px] items-center justify-center gap-2.5 rounded-xl border border-[#E8E6EF] bg-white px-5 py-3 text-sm font-semibold text-[#171522] transition-colors hover:border-[#C8C0FF] hover:bg-[#FCFBFF]"
            >
              <img
                src={image}
                alt=""
                className={
                  label === 'Google Play'
                    ? 'h-6 w-6 object-contain'
                    : label === 'APK Pure'
                      ? 'h-6 w-6 object-contain'
                      : 'h-4 w-4 object-contain'
                }
              />
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
