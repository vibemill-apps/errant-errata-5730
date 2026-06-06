"use client";

import React, { useState, useRef, useCallback } from "react";
import { comparisonData } from "@/lib/data";
import SplitColumn from "@/lib/components/SplitColumn";
import SynthesisSummary from "@/lib/components/SynthesisSummary";

export default function Home() {
  const [viewMode, setViewMode] = useState<"side-by-side" | "overlay">("side-by-side");
  const leftScrollRef = useRef<HTMLDivElement>(null);
  const rightScrollRef = useRef<HTMLDivElement>(null);

  const syncScroll = useCallback(
    (source: "left" | "right") =>
      (e: React.UIEvent<HTMLDivElement>) => {
        if (viewMode !== "side-by-side") return;
        const target = e.currentTarget;
        const otherScrollRef =
          source === "left" ? rightScrollRef : leftScrollRef;
        if (otherScrollRef.current) {
          otherScrollRef.current.scrollTop = target.scrollTop;
        }
      },
    [viewMode]
  );

  return (
    <main className="min-h-screen bg-gray-49 font-sans antialiased">
      {/* Title & framing */}
      <div className="max-w-6xl mx-auto pt-10 pb-4 px-4 md:px-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
          Who will face Karen Bass? LA voters still waiting to find out
        </h1>
        <p className="mt-3 text-lg text-gray-600 max-w-3xl">
          Results are still coming in from the mayoral primary in Los Angeles.
          LAist reporter Frank Stoltze discusses who may emerge to face Karen
          Bass in November.
        </p>

        {/* Mode toggle */}
        <div className="mt-4 flex items-center gap-3">
          <span className="text-sm font-medium text-gray-500">View:</span>
          <button
            onClick={() => setViewMode("side-by-side")}
            className={`px-3 py-1.5 text-sm rounded-lg transition ${
              viewMode === "side-by-side"
                ? "bg-blue-600 text-white shadow"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Side-by-side
          </button>
          <button
            onClick={() => setViewMode("overlay")}
            className={`px-3 py-1.5 text-sm rounded-lg transition ${
              viewMode === "overlay"
                ? "bg-blue-600 text-white shadow"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Overlay
          </button>
        </div>
      </div>

      {/* Split view */}
      {viewMode === "side-by-side" ? (
        <div className="max-w-6xl mx-auto px-4 md:px-8 pb-12">
          <div className="flex flex-col md:flex-row gap-0 md:gap-0 relative">
            {/* Left column */}
            <SplitColumn
              side="left"
              data={comparisonData.left}
              accentColor="blue"
              bgTint="bg-blue-50/60"
              borderAccent="border-blue-500"
              scrollRef={leftScrollRef}
              onScroll={syncScroll("left")}
            />

            {/* Vertical divider */}
            <div className="hidden md:block w-px bg-gray-300 self-stretch mx-0" />

            {/* Right column */}
            <SplitColumn
              side="right"
              data={comparisonData.right}
              accentColor="amber"
              bgTint="bg-amber-50/60"
              borderAccent="border-amber-500"
              scrollRef={rightScrollRef}
              onScroll={syncScroll("right")}
            />
          </div>
        </div>
      ) : (
        /* Overlay mode: show only one column at a time? For simplicity we just stack them with opacity */
        <div className="max-w-6xl mx-auto px-4 md:px-8 pb-12">
          <div className="relative">
            <SplitColumn
              side="left"
              data={comparisonData.left}
              accentColor="blue"
              bgTint="bg-blue-50/60"
              borderAccent="border-blue-500"
              scrollRef={leftScrollRef}
              onScroll={syncScroll("left")}
              overlay={true}
            />
            <div className="absolute inset-0 mix-blend-multiply">
              <SplitColumn
                side="right"
                data={comparisonData.right}
                accentColor="amber"
                bgTint="bg-amber-50/60"
                borderAccent="border-amber-500"
                scrollRef={rightScrollRef}
                onScroll={syncScroll("right")}
                overlay={true}
              />
            </div>
          </div>
        </div>
      )}

      {/* Synthesis summary */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 pb-16">
        <SynthesisSummary />
      </div>
    </main>
  );
}
// not sure why
