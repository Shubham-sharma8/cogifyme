"use client";
import React, { useState, useEffect, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Search,
  ArrowRight,
  ExternalLink,
  Download,
  Scale,
  Building2,
  Globe,
  Laptop,
  Compass,
  X,
  CornerDownLeft,
} from "lucide-react";
import { siteConfig } from "@/config/site";

export interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Web Studios" | "macOS Workstations (.DMG)" | "Safari Extensions" | "Benchmarks & Comparisons" | "Company & Support";
  href: string;
  external?: boolean;
  downloadUrl?: string;
  badge: string;
  icon?: string;
  keywords: string;
}

const COMMAND_ITEMS: CommandItem[] = [
  // Web Studios
  {
    id: "biodata-studio",
    title: "Marriage Biodata Maker Studio",
    subtitle: "242 Cultural Templates, 9 Languages, Vedic Kundali & 300-DPI PDF / Word Export",
    category: "Web Studios",
    href: "/biodata",
    badge: "biodata.cogify.me",
    icon: "/brand/Biodata/icon-sm.webp",
    keywords: "biodata marriage kundali pdf word hindu muslim sikh christian jain marathi gujarati",
  },
  {
    id: "biodata-launch",
    title: "Launch Live Biodata Maker (biodata.cogify.me)",
    subtitle: "Open real-time A4 Marriage Biodata Studio in browser",
    category: "Web Studios",
    href: siteConfig.biodata.webUrl,
    external: true,
    badge: "Live Web App ↗",
    icon: "/brand/Biodata/icon-sm.webp",
    keywords: "biodata.cogify.me launch studio online free",
  },
  {
    id: "ssb-studio",
    title: "SSB Stage-2 Test Practice Studio",
    subtitle: "Full Timed TAT, WAT (60 words/15s), SRT, SDT, GTO 9-Task Hub & IO Simulator",
    category: "Web Studios",
    href: "/ssb",
    badge: "ssb.cogify.me",
    icon: "/brand/SSB/icon.png",
    keywords: "ssb interview tat wat srt sdt gto piq olq defence army navy air force",
  },
  {
    id: "ssb-launch",
    title: "Launch Live SSB Practice Studio (ssb.cogify.me)",
    subtitle: "Open 98-Minute Stage-2 Psychology & GTO Command Deck",
    category: "Web Studios",
    href: siteConfig.ssb.webUrl,
    external: true,
    badge: "Live Web App ↗",
    icon: "/brand/SSB/icon.png",
    keywords: "ssb.cogify.me launch simulator tat wat srt full test",
  },

  // macOS Workstations
  {
    id: "helium",
    title: "Helium — Open-Source Multi-Protocol & Google Drive Pool Volume for macOS (v1.0.0)",
    subtitle: "Pool Google Drives + 25+ S3/R2/WebDAV/SFTP/SMB presets into /Volumes/Helium • Auto-Updater • Open Source (MIT)",
    category: "macOS Workstations (.DMG)",
    href: "/helium",
    downloadUrl: "/Helium.dmg",
    badge: "v1.0.0 • 6.3 MB DMG • MIT",
    icon: "/brand/Helium/icon-sm.webp",
    keywords: "helium open source github auto update google drive pool s3 r2 b2 webdav sftp smb nas macos finder zero bytes on disk time travel backup dmg v1.0.0",
  },
  {
    id: "helium-releases",
    title: "Helium What's New & Previous Releases (v1.0.0, v0.0.3, v0.0.2 & v0.0.1)",
    subtitle: "Full What's New in Helium v1.0.0 (Build 4), Open-Source GitHub repo & v0.0.3 / v0.0.2 / v0.0.1 DMG archive",
    category: "macOS Workstations (.DMG)",
    href: "/helium/releases",
    downloadUrl: "/Helium.dmg",
    badge: "Changelog & Archive",
    icon: "/brand/Helium/icon-sm.webp",
    keywords: "helium releases changelog whats new previous versions v1.0.0 v0.0.3 v0.0.2 v0.0.1 github open source dmg",
  },
  {
    id: "findy",
    title: "Findy — Open-Source Plain-English File Search, Space Lens & Vision OCR (v1.2)",
    subtitle: "Type 'pdfs this week over 1mb', Space Lens treemap (⌘4), Trash-safe Clean Up (⌘5), SHA-256 Duplicates (⌘6) & Downloaded From",
    category: "macOS Workstations (.DMG)",
    href: "/findy",
    downloadUrl: "/Findy.dmg",
    badge: "v1.2 • 4.5 MB DMG • MIT",
    icon: "/brand/Findy/icon-sm.webp",
    keywords: "findy file search spotlight finder alternative space lens treemap vision ocr duplicate finder sha256 downloaded from file shelf batch rename open source mit macos dmg v1.2",
  },
  {
    id: "taskyfy",
    title: "Taskyfy — Open-Source macOS Telemetry Studio & Plain-English Activity Monitor (v2.0)",
    subtitle: "Grouped process tree, 230+ plain-English daemons, 15-min leak watch, 7-day RAM advisor, port radar (:3000) & 30-day SQLite WAL",
    category: "macOS Workstations (.DMG)",
    href: "/taskyfy",
    downloadUrl: "/Taskyfy.dmg",
    badge: "v2.0 • 3.2 MB DMG • MIT",
    icon: "/brand/Taskyfy/icon-sm.webp",
    keywords: "taskyfy taskify activity monitor alternative process tree mds_stores windowserver memory leak watch 7 day ram advisor port radar 3000 sqlite wal open source mit macos dmg v2.0",
  },
  {
    id: "wheelify",
    title: "Wheelify — Open-Source 16-Tool Radial Command Workspace & Frontier AI (v2.0.0)",
    subtitle: "Hold ⌥ Space or middle-click for 16 radial Mac tools, inline math (2^10 * 3.14), live ECB FX, clipboard & Claude/GPT-6/Gemini/Ollama",
    category: "macOS Workstations (.DMG)",
    href: "/wheelify",
    downloadUrl: "/Wheelify.dmg",
    badge: "v2.0.0 • 1.9 MB DMG • MIT",
    icon: "/brand/Wheelify/icon-sm.webp",
    keywords: "wheelify radial menu launcher pie menu clipboard history scientific calculator hex bin unit currency converter ecb fx ask ai claude opus 5.5 gpt-6 astra gemini 4 argon ollama window manager color picker pomodoro open source mit macos dmg v2.0.0",
  },
  {
    id: "screenify",
    title: "Screenify — Open-Source macOS Screen Recorder, 240Hz Auto-Zoom & Local Whisper AI (v1.12.0)",
    subtitle: "Multi-track screen studio with 240Hz spring cursor smoothing, auto click-zooms, local Whisper captions, AI Smart Edit & invisible Teleprompter",
    category: "macOS Workstations (.DMG)",
    href: "/screenify",
    downloadUrl: siteConfig.screenify.downloadUrl,
    badge: "v1.12.0 • DMG • MIT",
    icon: "/brand/Screenify/icon.png",
    keywords: "screenify screen recorder studio video editor auto zoom 240hz spring cursor smoothing whisper ai captions deepfilternet teleprompter ai smart edit open source mit macos dmg v1.12.0",
  },
  {
    id: "wifyy",
    title: "Wifyy — 4-Hop Wi-Fi & Call Reliability Engine in Your Menu Bar (v1.0.0)",
    subtitle: "Real-time 4-hop network fault isolation, ITU-T 4.40 Call MOS, 5-min pre-call check, 1-click meeting join & bufferbloat radar",
    category: "macOS Workstations (.DMG)",
    href: "/wifyy",
    downloadUrl: siteConfig.wifyy.downloadUrl,
    badge: "v1.0.0 • 2.9 MB DMG • MIT",
    icon: "/brand/Wifyy/icon.png",
    keywords: "wifyy wifi wi-fi 4-hop network fault isolation call mos quality video call freeze zoom pre-call check auto-shield bufferbloat nettop speedtest networkquality rpm router ping lan devices open source mit macos dmg v1.0.0",
  },
  {
    id: "ottie",
    title: "Meet Ottie — The Cutest White Otter & Robo Companion Living on Your Mac (v1.0.0)",
    subtitle: "54 costumes (including Cutest Robo-Ottie), 93 spring animations, smart screen awareness & 7 full-screen break walls",
    category: "macOS Workstations (.DMG)",
    href: "/ottie",
    downloadUrl: siteConfig.ottie.downloadUrl,
    badge: "v1.0.0 • 2.4 MB DMG",
    icon: "/brand/Ottie/icon.png",
    keywords: "ottie meet ottie white otter cutest robo companion desktop pet macos break timer 20-20-20 eye rest peekaboo water reminder call parents peeka lookaway alternative dmg v1.0.0",
  },
  {
    id: "emdoc",
    title: "EmDoc PDF Workstation (v1.1)",
    subtitle: "7.8 MB Air-Gapped Native macOS PDF Editor, Merger, OCR & Bates Numbering • Released Nov 6, 2026",
    category: "macOS Workstations (.DMG)",
    href: "/emdoc",
    downloadUrl: siteConfig.emdoc.downloadUrl,
    badge: "v1.1 • 7.8 MB DMG",
    icon: "/brand/emdoc-icon-sm.webp",
    keywords: "pdf editor acrobat replacement merge compress ocr bates macos dmg v1.1",
  },
  {
    id: "emdoc-releases",
    title: "EmDoc Previous Versions & Release History",
    subtitle: "Download EmDoc v1.1, v1.0.0, v0.0.2 & v0.0.1 .DMG installers with SHA-256 checksums",
    category: "macOS Workstations (.DMG)",
    href: "/releases",
    downloadUrl: siteConfig.emdoc.downloadUrl,
    badge: "All Releases",
    icon: "/brand/emdoc-icon-sm.webp",
    keywords: "emdoc previous versions older versions release history changelog archive v1.1 v1.0 v0.0.2 v0.0.1 dmg",
  },
  {
    id: "lumenview",
    title: "LumenView Display & HiDPI Manager",
    subtitle: "Hardware DDC/CI External Monitor Brightness, Contrast, Volume & HiDPI Scaling",
    category: "macOS Workstations (.DMG)",
    href: "/lumenview",
    downloadUrl: siteConfig.lumenview.downloadUrl,
    badge: "1.2 MB DMG • DDC/CI",
    icon: "/brand/LumenView/icon-sm.webp",
    keywords: "monitor brightness ddc hidpi scaling resolution betterdisplay lunar macos",
  },
  {
    id: "metricove",
    title: "Metricove Menu Bar Telemetry",
    subtitle: "Real-Time Apple Silicon P/E CPU, GPU, RAM, Disk, Network & SMC Fan Monitor",
    category: "macOS Workstations (.DMG)",
    href: "/metricove",
    downloadUrl: siteConfig.metricove.downloadUrl,
    badge: "2.3 MB DMG • SMC/IOKit",
    icon: "/brand/Metricove/icon-sm.webp",
    keywords: "cpu gpu ram fan temperature battery menu bar istat menus stats macos",
  },
  {
    id: "netguard",
    title: "NetGuard Outbound Firewall",
    subtitle: "Real-Time Per-App Network Firewall, Connection Alerts & GeoIP World Traffic Map",
    category: "macOS Workstations (.DMG)",
    href: "/netguard",
    downloadUrl: siteConfig.netguard.downloadUrl,
    badge: "11 MB DMG • Firewall",
    icon: "/brand/NetGuard/icon-sm.webp",
    keywords: "firewall network monitor little snitch lulu geoip outbound blocker macos",
  },
  {
    id: "klipora",
    title: "Klipora Clipboard & Snippet Manager",
    subtitle: "Instant Global Hotkey Clipboard Timeline, Smart Filters & Plain-Text Paste",
    category: "macOS Workstations (.DMG)",
    href: "/klipora",
    downloadUrl: siteConfig.klipora.downloadUrl,
    badge: "6.8 MB DMG • 100% Local",
    icon: "/brand/Klipora/icon-sm.webp",
    keywords: "clipboard history pasteboard snippets paste maccy raycast macos",
  },
  {
    id: "show-free-space",
    title: "Show free space Disk Analyzer (v1.1.0)",
    subtitle: "Interactive Multi-Ring Sunburst & Treemap Storage Map, Dev Cache Cleaner & 7 Widgets",
    category: "macOS Workstations (.DMG)",
    href: "/show-free-space",
    downloadUrl: siteConfig.showFreeSpace.downloadUrl,
    badge: "v1.1.0 • 86.0 MB DMG",
    icon: "/brand/ShowFreeSpace/icon-sm.webp",
    keywords: "disk space analyzer storage cleaner sunburst daisydisk cleanmymac macos v1.1.0",
  },

  // Safari Extensions
  {
    id: "ad-blocker",
    title: "Ad Blocker - For Safari",
    subtitle: "75,000+ Native WebKit Content Blocking Rules, Anti-Tracking & Cookie Shield",
    category: "Safari Extensions",
    href: "/ad-blocker",
    badge: "iOS, iPadOS & macOS",
    icon: "/brand/Ad-Blocker/icon-sm.webp",
    keywords: "ad blocker safari content blocker privacy youtube ads 1blocker",
  },
  {
    id: "readereasy",
    title: "ReaderEasy Distraction-Free Reader",
    subtitle: "Bionic Reading Focus Mode, Dyslexia Fonts, OLED Dark Theme & TTS Audio",
    category: "Safari Extensions",
    href: "/readereasy",
    badge: "iOS, iPadOS & macOS",
    icon: "/brand/ReaderEasy/icon-sm.webp",
    keywords: "reader view bionic reading dyslexia font tts safari extension",
  },
  {
    id: "webclear",
    title: "WebClear Cookie & Cache Cleaner",
    subtitle: "One-Tap Per-Site Cookie, Cache, LocalStorage Inspector & UTM URL Stripper",
    category: "Safari Extensions",
    href: "/webclear",
    badge: "iOS, iPadOS & macOS",
    icon: "/brand/WebClear/icon-sm.webp",
    keywords: "clear cookies cache localstorage sessionstorage utm tracker cleaner safari",
  },
  {
    id: "weblenses",
    title: "WebLenses Website Health & SEO Auditor",
    subtitle: "6-in-1 Core Web Vitals (LCP, CLS, FCP), SEO, Accessibility & Security Inspector",
    category: "Safari Extensions",
    href: "/weblenses",
    badge: "iOS, iPadOS & macOS",
    icon: "/brand/WebLenses/icon-sm.webp",
    keywords: "seo audit core web vitals lighthouse accessibility security headers safari",
  },
  {
    id: "element-hider",
    title: "Element Hider Visual DOM Zapper",
    subtitle: "Point, Tap, and Permanently Hide Any Distracting Element on Any Website",
    category: "Safari Extensions",
    href: "/element-hider",
    badge: "iOS, iPadOS & macOS",
    icon: "/brand/Element-Hider/icon-sm.webp",
    keywords: "hide element dom blocker paywall popup sticky header safari",
  },
  {
    id: "invert",
    title: "Colour Invert Smart Dark Mode",
    subtitle: "Per-Site Smart Dark Mode & High-Contrast Inversion with Media Shield",
    category: "Safari Extensions",
    href: "/invert",
    badge: "iOS, iPadOS & macOS",
    icon: "/brand/Invert/icon-sm.webp",
    keywords: "dark mode color invert night mode noir dark reader safari",
  },

  // Benchmarks & Comparisons
  {
    id: "compare-hub",
    title: "All 7 macOS Benchmark Comparisons ($1,115+ Saved)",
    subtitle: "Interactive Apple Silicon RAM, Binary Size & 3-Year Subscription Savings Calculator",
    category: "Benchmarks & Comparisons",
    href: "/compare",
    badge: "Benchmark Hub",
    keywords: "compare benchmarks alternatives savings calculator ram binary size",
  },
  {
    id: "compare-emdoc",
    title: "EmDoc vs. Adobe Acrobat Pro & PDF Expert",
    subtitle: "5.0 MB vs. 1,200 MB • ~45 MB RAM vs. 950 MB • $0 vs. $719.64/3yr",
    category: "Benchmarks & Comparisons",
    href: "/compare/emdoc",
    badge: "$719 Saved",
    keywords: "emdoc adobe acrobat pdf expert preview comparison",
  },
  {
    id: "compare-netguard",
    title: "NetGuard vs. Little Snitch 6, LuLu & Radio Silence",
    subtitle: "11 MB Native Firewall + GeoIP Map vs. $59 Commercial Licenses",
    category: "Benchmarks & Comparisons",
    href: "/compare/netguard",
    badge: "$59 Saved",
    keywords: "netguard little snitch lulu firewall comparison",
  },
  {
    id: "compare-metricove",
    title: "Metricove vs. iStat Menus, Stats & Activity Monitor",
    subtitle: "2.3 MB Menu Bar Telemetry (~16 MB RAM) vs. Paid System Monitors",
    category: "Benchmarks & Comparisons",
    href: "/compare/metricove",
    badge: "$24 Saved",
    keywords: "metricove istat menus stats comparison",
  },
  {
    id: "compare-lumenview",
    title: "LumenView vs. BetterDisplay, Lunar & MonitorControl",
    subtitle: "1.2 MB Native DDC/CI & HiDPI Controller vs. $22–$23 Commercial Tools",
    category: "Benchmarks & Comparisons",
    href: "/compare/lumenview",
    badge: "$23 Saved",
    keywords: "lumenview betterdisplay lunar monitorcontrol comparison",
  },
  {
    id: "compare-klipora",
    title: "Klipora vs. Paste, Maccy & Raycast Clipboard",
    subtitle: "6.8 MB Local Clipboard Timeline vs. $89.97/3yr Cloud Subscriptions",
    category: "Benchmarks & Comparisons",
    href: "/compare/klipora",
    badge: "$89 Saved",
    keywords: "klipora paste maccy raycast clipboard comparison",
  },
  {
    id: "compare-sfs",
    title: "Show Free Space vs. DaisyDisk & CleanMyMac X",
    subtitle: "1.2 MB Multi-Threaded Sunburst Disk Cleaner vs. $119.85 Subscriptions",
    category: "Benchmarks & Comparisons",
    href: "/compare/show-free-space",
    badge: "$119 Saved",
    keywords: "show free space daisydisk cleanmymac disk inventory comparison",
  },
  {
    id: "compare-safari",
    title: "Cogify Safari Suite vs. 1Blocker, Dark Reader & Noir",
    subtitle: "6 Free Zero-Telemetry Safari Extensions vs. $149.85 Combined Paid Tools",
    category: "Benchmarks & Comparisons",
    href: "/compare/safari",
    badge: "$149 Saved",
    keywords: "safari extensions 1blocker dark reader noir wipr comparison",
  },

  // Company & Support
  {
    id: "products-catalog",
    title: "Complete Product Catalog (All 14 Apps & Studios)",
    subtitle: "Browse all 6 macOS DMG apps, 6 Safari extensions, and 2 real-time web studios",
    category: "Company & Support",
    href: "/products",
    badge: "14 Free Products",
    keywords: "products catalog all apps downloads",
  },
  {
    id: "enterprise",
    title: "Enterprise License Replacement & Security Audit",
    subtitle: "Free enterprise pilot, source/binary auditing, and custom tool development",
    category: "Company & Support",
    href: "/enterprise",
    badge: "70–90% Savings",
    keywords: "enterprise license replacement audit pilot custom software",
  },
  {
    id: "about",
    title: "About COGIFY & Engineering Manifesto",
    subtitle: "Founded by Shubham Sharma • C++20, Swift 6 & Client-Side Web Architecture",
    category: "Company & Support",
    href: "/about",
    badge: "Manifesto",
    keywords: "about shubham sharma founder philosophy timeline",
  },
  {
    id: "suggestions",
    title: "Feature Requests & Bug Reports",
    subtitle: "Submit an idea or report an issue for any Cogify app or web studio",
    category: "Company & Support",
    href: "/suggestions",
    badge: "Feedback",
    keywords: "suggestions feedback bug report feature request",
  },
  {
    id: "contact",
    title: "Contact COGIFY Engineering",
    subtitle: "Direct technical support, enterprise inquiries, and partnership channel",
    category: "Company & Support",
    href: "/contact",
    badge: "Support",
    keywords: "contact email support inquiry",
  },
];

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleClose = React.useCallback(() => {
    setQuery("");
    setSelectedIndex(0);
    onClose();
  }, [onClose]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMAND_ITEMS;
    return COMMAND_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredItems.length > 0 ? (prev + 1) % filteredItems.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredItems.length > 0
            ? (prev - 1 + filteredItems.length) % filteredItems.length
            : 0
        );
      } else if (e.key === "Enter" && filteredItems[selectedIndex]) {
        e.preventDefault();
        const target = filteredItems[selectedIndex];
        handleClose();
        if (target.external) {
          window.open(target.href, "_blank", "noopener,noreferrer");
        } else {
          router.push(target.href);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, filteredItems, selectedIndex, handleClose, router]);

  if (!open) return null;

  const grouped = filteredItems.reduce<Record<string, CommandItem[]>>(
    (acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    },
    {}
  );

  let runningIdx = -1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="COGIFY Quick Command Launcher"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 dark:bg-black/75 backdrop-blur-sm"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Command Window */}
      <div className="relative z-10 w-full max-w-2xl rounded-[24px] bg-white dark:bg-[#141417] border border-black/10 dark:border-white/15 shadow-2xl overflow-hidden">
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-black/[0.07] dark:border-white/[0.08]">
          <Search className="w-4 h-4 text-[#777] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Jump to any of 14 apps, web studios, .DMG downloads, or releases..."
            className="w-full bg-transparent text-sm text-[#111] dark:text-[#f5f5f7] placeholder-[#888] dark:placeholder-[#666] focus:outline-none"
            aria-label="Search COGIFY products, web studios, and benchmarks"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedIndex(0);
              }}
              className="p-1 rounded-md text-[#777] hover:text-[#111] dark:hover:text-white cursor-pointer"
              aria-label="Clear search query"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={handleClose}
            className="px-2 py-1 rounded-md bg-black/[0.05] dark:bg-white/[0.06] text-[10px] font-mono text-[#666] dark:text-[#a1a1aa] hover:text-[#111] dark:hover:text-white cursor-pointer shrink-0"
          >
            ESC
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[62vh] overflow-y-auto p-2 space-y-3 overscroll-contain">
          {filteredItems.length === 0 ? (
            <div className="py-12 px-4 text-center">
              <p className="text-sm font-semibold text-[#111] dark:text-[#f5f5f7]">
                No matching app, studio, or release found for &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs text-[#666] dark:text-[#a1a1aa] mt-1">
                Try searching for &ldquo;EmDoc&rdquo;, &ldquo;Biodata&rdquo;, &ldquo;SSB&rdquo;, &ldquo;Firewall&rdquo;, or &ldquo;Safari&rdquo;.
              </p>
            </div>
          ) : (
            Object.entries(grouped).map(([category, items]) => (
              <div key={category}>
                <div className="px-3 py-1 text-[10px] font-mono font-semibold uppercase tracking-widest text-[#777] dark:text-[#888] flex items-center gap-1.5">
                  {category === "Web Studios" && <Globe className="w-3 h-3" />}
                  {category === "macOS Workstations (.DMG)" && <Laptop className="w-3 h-3" />}
                  {category === "Safari Extensions" && <Compass className="w-3 h-3" />}
                  {category === "Benchmarks & Comparisons" && <Scale className="w-3 h-3" />}
                  {category === "Company & Support" && <Building2 className="w-3 h-3" />}
                  <span>{category}</span>
                </div>
                <div className="mt-1 space-y-0.5">
                  {items.map((item) => {
                    runningIdx += 1;
                    const itemIndex = runningIdx;
                    const isActive = itemIndex === selectedIndex;
                    return (
                      <div
                        key={item.id}
                        onMouseEnter={() => setSelectedIndex(itemIndex)}
                        onClick={() => {
                          handleClose();
                          if (item.external) {
                            window.open(item.href, "_blank", "noopener,noreferrer");
                          } else {
                            router.push(item.href);
                          }
                        }}
                        className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-colors ${
                          isActive
                            ? "bg-[#111] text-white dark:bg-white dark:text-[#111]"
                            : "text-[#111] dark:text-[#e4e4e7] hover:bg-black/[0.04] dark:hover:bg-white/[0.04]"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          {item.icon ? (
                            <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-black/10 dark:border-white/10 shrink-0 bg-[#f5f5f5] dark:bg-[#1d1d22]">
                              <Image
                                src={item.icon}
                                alt={item.title}
                                fill
                                className="object-cover"
                                sizes="32px"
                              />
                            </div>
                          ) : (
                            <div
                              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                                isActive
                                  ? "bg-white/15 border-white/20 text-white dark:bg-black/10 dark:border-black/15 dark:text-[#111]"
                                  : "bg-[#f5f5f5] dark:bg-white/[0.05] border-black/10 dark:border-white/10 text-[#111] dark:text-[#f5f5f7]"
                              }`}
                            >
                              {item.category === "Benchmarks & Comparisons" ? (
                                <Scale className="w-4 h-4" />
                              ) : (
                                <Building2 className="w-4 h-4" />
                              )}
                            </div>
                          )}

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold truncate">
                                {item.title}
                              </span>
                            </div>
                            <p
                              className={`text-[11px] truncate mt-0.5 ${
                                isActive
                                  ? "text-white/75 dark:text-black/70"
                                  : "text-[#666] dark:text-[#a1a1aa]"
                              }`}
                            >
                              {item.subtitle}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {item.downloadUrl && (
                            <a
                              href={item.downloadUrl}
                              download
                              onClick={(e) => e.stopPropagation()}
                              className={`px-2 py-1 rounded-md text-[10px] font-mono font-semibold inline-flex items-center gap-1 ${
                                isActive
                                  ? "bg-white text-[#111] dark:bg-[#111] dark:text-white"
                                  : "bg-black/[0.06] dark:bg-white/[0.08] text-[#111] dark:text-[#f5f5f7]"
                              }`}
                              title={`Direct Download ${item.title} (.DMG)`}
                            >
                              <Download className="w-3 h-3" />
                              <span>DMG</span>
                            </a>
                          )}
                          <span
                            className={`text-[10px] font-mono px-2 py-0.5 rounded-md tabular-nums ${
                              isActive
                                ? "bg-white/15 text-white dark:bg-black/10 dark:text-[#111]"
                                : "bg-black/[0.05] dark:bg-white/[0.06] text-[#555] dark:text-[#a1a1aa]"
                            }`}
                          >
                            {item.badge}
                          </span>
                          {item.external ? (
                            <ExternalLink
                              className={`w-3.5 h-3.5 ${
                                isActive ? "text-white dark:text-[#111]" : "text-[#888]"
                              }`}
                            />
                          ) : (
                            <ArrowRight
                              className={`w-3.5 h-3.5 ${
                                isActive ? "text-white dark:text-[#111]" : "text-[#888]"
                              }`}
                            />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Keyboard Hints */}
        <div className="px-4 py-2.5 bg-[#f5f5f5] dark:bg-[#0b0b0d] border-t border-black/[0.07] dark:border-white/[0.08] flex items-center justify-between text-[11px] text-[#666] dark:text-[#a1a1aa]">
          <div className="flex items-center gap-3 font-mono">
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-[#141417] border border-black/10 dark:border-white/10 text-[10px]">
                ↑↓
              </kbd>
              Navigate
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-[#141417] border border-black/10 dark:border-white/10 text-[10px] inline-flex items-center">
                <CornerDownLeft className="w-2.5 h-2.5" />
              </kbd>
              Open
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-[#141417] border border-black/10 dark:border-white/10 text-[10px]">
                ESC
              </kbd>
              Close
            </span>
          </div>
          <span className="font-mono text-[10px] text-[#555] dark:text-[#a1a1aa]">
            14 Free Apps &amp; Web Studios • 0 Bytes Telemetry
          </span>
        </div>
      </div>
    </div>
  );
}
