export function MiningAppShowcase() {
  return (
    <section
      aria-label="InterLink mobile mining app"
      className="overflow-hidden bg-white"
    >
      <div className="relative mx-auto h-[430px] max-w-[1440px] overflow-hidden bg-[#FBFAFF] sm:h-[560px] lg:h-[650px]">
        <svg
          viewBox="0 0 1440 650"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          role="img"
          aria-labelledby="mining-art-title mining-art-description"
        >
          <title id="mining-art-title">InterLink mobile mining app</title>
          <desc id="mining-art-description">
            A member viewing ITLG mining rewards in the InterLink app.
          </desc>

          <defs>
            <linearGradient id="showcase-bg" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#FAFAFD" />
              <stop offset="100%" stopColor="#F4F2FF" />
            </linearGradient>
            <linearGradient id="phone-card" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#F8F9FF" />
            </linearGradient>
            <linearGradient id="gold-coin" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#FFE98A" />
              <stop offset="100%" stopColor="#EFB51C" />
            </linearGradient>
            <linearGradient id="jacket" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#A99B91" />
              <stop offset="55%" stopColor="#C5B7AC" />
              <stop offset="100%" stopColor="#8D8179" />
            </linearGradient>
            <filter id="phone-shadow" x="-30%" y="-20%" width="160%" height="150%">
              <feDropShadow dx="0" dy="12" stdDeviation="16" floodOpacity=".18" />
            </filter>
          </defs>

          <rect width="1440" height="650" fill="url(#showcase-bg)" />
          <circle
            cx="1340"
            cy="310"
            r="405"
            fill="none"
            stroke="#8070FF"
            strokeWidth="74"
          />

          <ellipse cx="225" cy="620" rx="170" ry="24" fill="#D6D1EB" opacity=".45" />

          <g aria-hidden="true">
            <path
              d="M92 650 126 411c12-71 59-112 119-112 66 0 106 47 119 117l43 234H92Z"
              fill="url(#jacket)"
            />
            <path
              d="M135 405c-32 31-53 76-61 132L49 650h95l28-204Z"
              fill="#B5A69B"
            />
            <path
              d="M337 408c31 34 49 80 61 135l22 107h-83l-43-205Z"
              fill="#A99B91"
            />
            <path
              d="M193 580h87l-12 70h-93Z"
              fill="#34343B"
            />
            <path
              d="M274 580h72l18 70h-86Z"
              fill="#25252B"
            />
            <path
              d="M200 301c-24-20-35-47-33-78 3-43 27-74 67-77 42-3 72 26 75 71 3 35-10 66-34 86Z"
              fill="#252321"
            />
            <path
              d="M214 220c6-18 25-32 48-30 20 1 36 15 39 34l-4 55c-8 28-29 44-50 42-24-3-42-25-42-54Z"
              fill="#C7906F"
            />
            <path
              d="M189 212c4-42 29-72 70-68 31 3 51 24 53 56-23-9-36-23-42-39-16 20-42 30-81 29Z"
              fill="#211F20"
            />
            <path
              d="m210 398 34 70 35-70-17-40h-35Z"
              fill="#E2DAD5"
              opacity=".8"
            />
            <path d="m151 422 40 95-26 13-39-87Z" fill="#C5B7AC" />
            <path d="m339 422-36 95 25 13 40-87Z" fill="#A99B91" />
          </g>

          <g filter="url(#phone-shadow)">
            <rect
              x="386"
              y="-78"
              width="510"
              height="790"
              rx="58"
              fill="#202127"
            />
            <rect
              x="402"
              y="-63"
              width="478"
              height="756"
              rx="46"
              fill="url(#phone-card)"
            />
            <rect x="581" y="-49" width="118" height="24" rx="12" fill="#202127" />

            <rect x="429" y="12" width="424" height="139" rx="24" fill="#FFFFFF" />
            <text x="458" y="58" fill="#5D606D" fontSize="18" fontFamily="Arial">
              Google for Startups
            </text>
            <text x="458" y="91" fill="#7063E8" fontSize="24" fontWeight="700" fontFamily="Arial">
              InterLink Labs
            </text>
            <circle cx="785" cy="75" r="31" fill="#F0EDFF" />
            <path d="M771 75h28M785 61v28" stroke="#6C5CE7" strokeWidth="5" strokeLinecap="round" />

            <rect x="429" y="170" width="201" height="170" rx="22" fill="#FFFFFF" />
            <rect x="647" y="170" width="206" height="170" rx="22" fill="#FFFFFF" />
            <text x="458" y="213" fill="#252631" fontSize="24" fontWeight="700" fontFamily="Arial">
              420,316
            </text>
            <text x="458" y="244" fill="#8A8D98" fontSize="18" fontFamily="Arial">
              $ITLG
            </text>
            <circle cx="535" cy="294" r="28" fill="#E8E3FF" />
            <circle cx="535" cy="294" r="17" fill="#8B7BFF" />
            <text x="529" y="301" fill="#FFFFFF" fontSize="21" fontWeight="700" fontFamily="Arial">
              I
            </text>

            <text x="675" y="213" fill="#252631" fontSize="24" fontWeight="700" fontFamily="Arial">
              120,680
            </text>
            <text x="675" y="244" fill="#8A8D98" fontSize="17" fontFamily="Arial">
              $ITLG Recoverable
            </text>
            <ellipse cx="750" cy="295" rx="65" ry="24" fill="#7B6BFF" opacity=".8" />
            <circle cx="750" cy="278" r="39" fill="url(#gold-coin)" stroke="#E9B62B" strokeWidth="4" />
            <path
              d="M733 280c6-13 25-19 37-8 9 9 4 25-8 29-11 4-24-3-25-14m2 0 13 8"
              fill="none"
              stroke="#C49317"
              strokeWidth="5"
              strokeLinecap="round"
            />

            <rect x="429" y="360" width="424" height="246" rx="22" fill="#FFFFFF" />
            <text x="458" y="405" fill="#252631" fontSize="22" fontWeight="700" fontFamily="Arial">
              Mine $ITLG to Protect
            </text>
            <text x="458" y="434" fill="#252631" fontSize="22" fontWeight="700" fontFamily="Arial">
              the Human Network!
            </text>
            <circle cx="743" cy="483" r="70" fill="#EFF1FF" />
            <circle cx="743" cy="483" r="45" fill="#1D244D" />
            <circle cx="743" cy="483" r="27" fill="#344A9C" />
            <circle cx="743" cy="483" r="12" fill="#101426" />
            <circle cx="687" cy="444" r="14" fill="#FFFFFF" stroke="#C9C8D5" strokeWidth="4" />
            <circle cx="800" cy="450" r="15" fill="#FFFFFF" stroke="#C9C8D5" strokeWidth="4" />
            <circle cx="690" cy="529" r="12" fill="#FFFFFF" stroke="#C9C8D5" strokeWidth="4" />
            <circle cx="801" cy="532" r="12" fill="url(#gold-coin)" />
            <path d="M700 451 720 468M783 458 767 470M702 520 720 500M784 507l10 17" stroke="#8A8CA2" strokeWidth="3" />
          </g>
        </svg>
      </div>
    </section>
  );
}
