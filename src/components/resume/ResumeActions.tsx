"use client";

import { Download, ExternalLink, Printer } from "lucide-react";
import { emitSoundEvent } from "@/lib/soundEffects";

export function ResumeActions() {
  return (
    <div className="no-print flex flex-wrap items-center gap-3">
      <a
        href="/resume/Sarthak_Shaw_Resume.pdf"
        download="Sarthak_Shaw_Resume.pdf"
        className="inline-flex items-center gap-2 rounded-sm bg-[#C5F467] px-5 py-2.5 text-sm font-semibold text-[#08090A] transition-transform hover:-translate-y-0.5 hover:bg-[#d4fa85]"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        <span>Download PDF</span>
      </a>

      <a
        href="/resume/Sarthak_Shaw_Resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-sm border border-[#282D2B] bg-[#101214] px-4 py-2.5 text-sm font-medium text-[#F4F5F3] transition-colors hover:border-[#C5F467] hover:text-[#C5F467]"
      >
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
        <span>Open PDF</span>
      </a>

      <button
        type="button"
        onClick={() => {
          emitSoundEvent("file");
          window.print();
        }}
        className="inline-flex items-center gap-2 rounded-sm border border-[#282D2B] bg-[#101214] px-4 py-2.5 text-sm font-medium text-[#969B99] transition-colors hover:border-[#C5F467] hover:text-[#F4F5F3]"
      >
        <Printer className="h-4 w-4" aria-hidden="true" />
        <span>Print Page</span>
      </button>
    </div>
  );
}
