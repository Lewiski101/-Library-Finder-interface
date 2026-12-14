import React, { useEffect, useState } from 'react';
import { Monitor, Tablet, Smartphone, BookOpenCheck, X } from 'lucide-react';
import { LayoutMode } from '../types';

interface PresentationWrapperProps {
  children: (layoutMode: LayoutMode) => React.ReactNode;
}

export const PresentationWrapper: React.FC<PresentationWrapperProps> = ({ children }) => {
  const [previewMode, setPreviewMode] = useState<'auto' | 'tablet' | 'mobile'>('auto');
  const [windowWidth, setWindowWidth] = useState<number>(
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  const [showGuide, setShowGuide] = useState<boolean>(false);

  useEffect(() => {
    const onResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const computedLayoutMode: LayoutMode =
    previewMode === 'mobile'
      ? 'mobile'
      : previewMode === 'tablet'
        ? 'tablet'
        : windowWidth >= 1024
          ? 'desktop'
          : windowWidth >= 700
            ? 'tablet'
            : 'mobile';

  const frameClass =
    previewMode === 'mobile'
      ? 'w-full md:w-[395px] h-dvh md:h-[810px] md:max-h-[844px] md:rounded-[38px] md:border-[8px] md:border-[#111114] md:shadow-2xl overflow-hidden flex flex-col relative mx-auto'
      : previewMode === 'tablet'
        ? 'w-full md:w-[768px] h-dvh md:h-[860px] md:rounded-[28px] md:border-[6px] md:border-[#111114] md:shadow-2xl overflow-hidden flex flex-col relative mx-auto'
        : 'w-full min-h-dvh flex flex-col relative';

  return (
    <div className="min-h-screen w-full bg-[#ECECEF] flex flex-col">
      {/* Subtle Desktop Demo Toolbar (Hidden on mobile viewports) */}
      <div className="hidden md:flex w-full max-w-7xl mx-auto items-center justify-between px-5 py-2 text-xs text-[#52525B]">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-[#111114]">StudySpot</span>
          <span className="text-[#A1A1AA]">•</span>
          <span>CSE 2312 HCI Responsive Prototype</span>
        </div>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Preview viewport mode"
            className="inline-flex items-center bg-white border border-[#E4E4E7] rounded-full p-0.5 shadow-2xs"
          >
            <button
              type="button"
              onClick={() => setPreviewMode('auto')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold transition-colors cursor-pointer ${
                previewMode === 'auto'
                  ? 'bg-[#111114] text-white'
                  : 'text-[#52525B] hover:text-[#111114]'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Web Responsive</span>
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode('tablet')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold transition-colors cursor-pointer ${
                previewMode === 'tablet'
                  ? 'bg-[#111114] text-white'
                  : 'text-[#52525B] hover:text-[#111114]'
              }`}
            >
              <Tablet className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Tablet</span>
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode('mobile')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold transition-colors cursor-pointer ${
                previewMode === 'mobile'
                  ? 'bg-[#111114] text-white'
                  : 'text-[#52525B] hover:text-[#111114]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mobile</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowGuide((g) => !g)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-semibold transition-colors cursor-pointer ${
              showGuide
                ? 'bg-[#111114] text-white border-[#111114]'
                : 'bg-white text-[#111114] border-[#E4E4E7] hover:border-[#111114]'
            }`}
          >
            <BookOpenCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>HCI Demo Guide</span>
          </button>
        </div>
      </div>

      {/* Main Layout Area */}
      <div
        className={`w-full flex-1 flex items-start justify-center ${
          previewMode === 'auto' ? '' : 'px-0 md:px-4 md:pb-8'
        }`}
      >
        <div className={frameClass}>{children(computedLayoutMode)}</div>

        {/* Optional Collapsible HCI Evaluation & Demo Guide */}
        {showGuide && (
          <aside
            aria-label="CSE 2312 HCI Demo Guide"
            className="hidden md:block w-80 bg-white rounded-3xl border border-[#E4E4E7] p-5 shadow-lg space-y-3.5 text-xs ml-4 mr-4 mt-2 shrink-0"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-bold text-[#111114]">
                CSE 2312 HCI Demo Flow
              </h2>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close demo guide"
                className="w-7 h-7 rounded-full border border-[#E4E4E7] flex items-center justify-center text-[#52525B] hover:bg-[#F4F4F5] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5 text-[#52525B] leading-relaxed">
              <div className="p-2.5 rounded-xl bg-[#F4F4F5]">
                <strong className="text-[#111114] block">Gestalt Principles (Lectures 1 &amp; 5)</strong>
                Common Region cards, Proximity grouping, Similarity (black interactive CTAs), and Figure–Ground contrast.
              </div>
              <div className="p-2.5 rounded-xl bg-[#F4F4F5]">
                <strong className="text-[#111114] block">Nielsen&apos;s Heuristics (Lecture 2)</strong>
                Live AJAX status, real-world dB/map match, 1-tap Undo, dynamic conflict prevention, and Recognition over Recall.
              </div>
              <div className="p-2.5 rounded-xl bg-[#F4F4F5]">
                <strong className="text-[#111114] block">Shneiderman&apos;s 8 Golden Rules (Lecture 2)</strong>
                Consistent nav (4 tabs), shortcuts (Alt+1–4, /), informative feedback, QR closure, and easy reversal.
              </div>
              <div className="p-2.5 rounded-xl bg-[#F4F4F5]">
                <strong className="text-[#111114] block">WCAG 2.2 POUR &amp; Assistive Tech (Lecture 7)</strong>
                Skip link, ARIA live announcements, Aa Text Scale (XL), High Contrast AAA, Color-Blind Safe Patterns, Reduced Motion, and Voice TTS.
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};
