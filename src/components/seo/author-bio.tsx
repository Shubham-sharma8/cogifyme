import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ExternalLink, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { AppleLogoIcon, GitHubIcon } from "@/components/ui/platform-icons";

interface AuthorBioProps {
  currentSlug?: string;
  contextLabel?: string;
}

export function AuthorBio({
  contextLabel = "Engineered & Maintained by Shubham Sharma",
}: AuthorBioProps) {
  return (
    <section
      aria-label="Author & Engineering Attribution"
      className="max-w-[980px] mx-auto px-5 sm:px-8 py-14 border-t border-black/[0.06] dark:border-white/[0.07]"
    >
      {/* E-E-A-T Author Card */}
      <div className="rounded-[24px] bg-white dark:bg-[#141417] border border-black/[0.07] dark:border-white/[0.08] p-6 sm:p-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4 sm:gap-5">
            <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#111] dark:bg-[#0b0b0d] border border-black/10 dark:border-white/10 flex items-center justify-center shrink-0 overflow-hidden">
              <Image
                src="/brand/logo_white.png"
                alt="Shubham Sharma — Founder & Systems Architect at COGIFY"
                width={36}
                height={36}
                className="w-8 h-8 object-contain"
              />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#f5f5f5] dark:bg-white/[0.07] text-[#111] dark:text-[#f5f5f7] text-[11px] font-semibold uppercase tracking-wider">
                  <CheckCircle2 className="w-3 h-3" /> Verified Systems Architect
                </span>
                <span className="text-xs text-[#666] dark:text-[#a1a1aa] font-mono">
                  {contextLabel}
                </span>
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-[#111] dark:text-white">
                <Link href="/about" className="hover:underline">
                  Shubham Sharma
                </Link>{" "}
                <span className="text-sm font-normal text-[#666] dark:text-[#a1a1aa]">
                  — Founder &amp; Lead Systems Architect, COGIFY
                </span>
              </h2>

              <p className="text-xs sm:text-sm text-[#555] dark:text-[#a1a1aa] leading-relaxed mt-2 max-w-3xl">
                Systems engineer specializing in native Apple Silicon software (<code className="text-xs font-mono text-[#111] dark:text-[#e4e4e7]">C++20</code>,{" "}
                <code className="text-xs font-mono text-[#111] dark:text-[#e4e4e7]">Swift 6</code>,{" "}
                <code className="text-xs font-mono text-[#111] dark:text-[#e4e4e7]">AppKit</code>,{" "}
                <code className="text-xs font-mono text-[#111] dark:text-[#e4e4e7]">Safari WebKit Extensions</code>) and real-time client-side web studios (<code className="text-xs font-mono text-[#111] dark:text-[#e4e4e7]">biodata.cogify.me</code> &amp; <code className="text-xs font-mono text-[#111] dark:text-[#e4e4e7]">ssb.cogify.me</code>). Every Cogify application is hand-architected for sub-second startup, deterministic memory bounds, and 100% air-gapped local privacy.
              </p>

              <div className="flex flex-wrap items-center gap-4 mt-4 text-xs font-semibold text-[#111] dark:text-white">
                <a
                  href={siteConfig.appleDeveloperUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  <AppleLogoIcon className="w-3.5 h-3.5 -mt-0.5" />
                  Apple Developer ID #1643497398
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href="https://github.com/Shubham-sharma8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#555] dark:text-[#a1a1aa] hover:text-[#111] dark:hover:text-white transition-colors"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  GitHub (@Shubham-sharma8)
                  <ExternalLink className="w-3 h-3" />
                </a>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1 text-[#555] dark:text-[#a1a1aa] hover:text-[#111] dark:hover:text-white transition-colors"
                >
                  All 22 Apps →
                </Link>
                <Link
                  href="/compare"
                  className="inline-flex items-center gap-1 text-[#555] dark:text-[#a1a1aa] hover:text-[#111] dark:hover:text-white transition-colors"
                >
                  Benchmarks →
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1 text-[#555] dark:text-[#a1a1aa] hover:text-[#111] dark:hover:text-white transition-colors"
                >
                  About →
                </Link>
                <Link
                  href="/privacy"
                  className="inline-flex items-center gap-1 text-[#555] dark:text-[#a1a1aa] hover:text-[#111] dark:hover:text-white transition-colors"
                >
                  Privacy Spec →
                </Link>
                <Link
                  href="/enterprise"
                  className="inline-flex items-center gap-1 text-[#555] dark:text-[#a1a1aa] hover:text-[#111] dark:hover:text-white transition-colors"
                >
                  Enterprise →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
