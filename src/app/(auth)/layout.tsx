import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In",
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#050D1B] flex">
      {/* Left side — branding */}
      <div className="hidden lg:flex flex-col w-[45%] relative overflow-hidden bg-gradient-to-br from-[#040C1A] to-[#0A1628]">
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(0,200,100,1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(0,200,100,1) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
        {/* Glow orbs */}
        <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-green-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-cyan-500/8 rounded-full blur-3xl" />

        <div className="relative flex flex-col h-full p-12">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-auto">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-[0_0_20px_rgba(0,200,100,0.5)]">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <span className="font-bold text-white text-xl">GovTrack</span>
              <span className="text-green-400 font-bold text-xl"> Nigeria</span>
            </div>
          </div>

          {/* Main content */}
          <div className="my-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold mb-6 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Ogun State Official Platform
            </div>

            <h2 className="text-4xl font-black text-white leading-tight mb-4">
              Accountability.<br />
              <span className="gradient-text">Transparency.</span><br />
              Progress.
            </h2>

            <p className="text-[#8BA3BE] leading-relaxed mb-10">
              The complete government project monitoring system for Ogun State. Every project, every naira, every contractor — tracked in real-time.
            </p>

            {/* Feature list */}
            <div className="space-y-4">
              {[
                "Real-time project tracking across all 20 LGAs",
                "AI-powered progress analysis & fraud detection",
                "Automated alerts: SMS, email & in-app notifications",
                "Governor executive dashboard with full analytics",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#8BA3BE] text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom stats */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/5">
            {[
              { value: "148", label: "Projects" },
              { value: "₦38B+", label: "Tracked" },
              { value: "20", label: "LGAs" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-xl font-black gradient-text">{stat.value}</div>
                <div className="text-xs text-[#4A6580]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right side — form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        {children}
      </div>
    </div>
  );
}
