const GITHUB_URL = "https://github.com/cyber-dev0x/truthlens";

export default function Footer() {
  return (
    <footer className="border-t-2 border-[#2a2a3f] bg-[#060609] py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-[#ff2020] flex items-center justify-center">
            <span className="font-pixel text-[8px] text-[#0a0a0f]">T</span>
          </div>
          <span className="font-pixel text-[9px] text-[#6060a0]">
            TRUTH<span className="text-[#ff2020]">LENS</span>
          </span>
        </div>

        {/* Center */}
        <p className="font-pixel text-[7px] text-[#2a2a3f] text-center">
          FACTS SOURCED FROM PUBLIC RECORDS // EDUCATIONAL USE
        </p>

        {/* GitHub */}
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-[#6060a0] hover:text-[#1a6fff] transition-colors group"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
          </svg>
          <span className="font-pixel text-[7px] group-hover:text-[#1a6fff] transition-colors">
            github.com/cyber-dev0x/truthlens
          </span>
        </a>
      </div>

      {/* Bottom pixel bar */}
      <div className="mt-6 flex gap-px max-w-6xl mx-auto">
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="flex-1 h-px"
            style={{ background: i % 2 === 0 ? "#ff2020" : "#1a6fff", opacity: 0.2 }}
          />
        ))}
      </div>
    </footer>
  );
}
