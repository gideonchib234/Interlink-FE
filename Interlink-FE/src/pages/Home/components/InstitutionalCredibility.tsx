import awsStartupsLogo from '../../../assets/aws-startups.png';
import nistLogo from '../../../assets/nist-logo.png';
import nyseLogo from '../../../assets/nyse-logo.png';

export function InstitutionalCredibility() {
  return (
    <section id="about" className="bg-white px-6 py-24 text-center">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-3 text-3xl font-bold text-[#6C5CE7] sm:text-4xl">
          Institutional Credibility
        </h2>
        <p className="mb-2 text-lg font-semibold text-gray-900">
          Trusted by the world&apos;s best.
        </p>
        <p className="mx-auto mb-12 max-w-md text-sm text-gray-500">
          Independently verified by the institutions that define global
          standards.
        </p>

        <p className="mb-6 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400">
          TRUSTED BY
        </p>

        <div className="mx-auto mb-4 grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-4">
          <div className="flex h-16 items-center justify-center rounded-xl border border-gray-100 bg-[#F8F9FB] px-4 text-xs font-bold tracking-tight text-gray-800">
            NEW TO THE STREET
          </div>
          <div className="flex h-16 items-center justify-center rounded-xl border border-gray-100 bg-[#F8F9FB] px-4">
            <img
              src={awsStartupsLogo}
              alt="AWS"
              className="h-8 w-auto object-contain"
            />
            <span className="ml-1 text-sm font-normal text-gray-500">startups</span>
          </div>
          <div className="flex h-16 items-center justify-center rounded-xl border border-gray-100 bg-[#F8F9FB] px-4 text-sm font-semibold text-gray-700">
            <span className="font-bold text-blue-500">G</span>
            <span className="font-bold text-red-500">o</span>
            <span className="font-bold text-yellow-500">o</span>
            <span className="font-bold text-blue-500">g</span>
            <span className="font-bold text-green-500">l</span>
            <span className="font-bold text-red-500">e</span>
            <span className="ml-1.5 font-normal text-gray-500">for Startups</span>
          </div>
          <div className="flex h-16 items-center justify-center rounded-xl border border-gray-100 bg-[#F8F9FB] px-4">
            <img src={nistLogo} alt="NIST" className="h-8 w-auto object-contain" />
          </div>
        </div>

        <div className="flex justify-center">
          <div className="flex h-16 w-44 items-center justify-center rounded-xl border border-gray-100 bg-[#F8F9FB] px-4">
            <img src={nyseLogo} alt="NYSE" className="h-10 w-full object-contain" />
          </div>
        </div>
      </div>
    </section>
  );
}
