"use client";

import React, { RefObject } from "react";
import { CandidateData } from "@/lib/data";

interface SplitColumnProps {
  side: "left" | "right";
  data: CandidateData;
  accentColor: string;
  bgTint: string;
  borderAccent: string;
  scrollRef: RefObject<HTMLDivElement | null>;
  onScroll: (e: React.UIEvent<HTMLDivElement>) => void;
  overlay?: boolean;
}

export default function SplitColumn({
  side,
  data,
  bgTint,
  borderAccent,
  scrollRef,
  onScroll,
  overlay = false,
}: SplitColumnProps) {
  const bgClass = overlay
    ? "bg-white/90 backdrop-blur-sm"
    : `bg-white ${bgTint}`;

  return (
    <div
      ref={scrollRef as React.Ref<HTMLDivElement>}
      onScroll={onScroll}
      className={`flex-1 overflow-y-auto max-h-[70vh] p-4 md:p-6 ${bgClass} border-t-4 ${borderAccent} ${
        overlay ? "rounded-xl shadow-none" : "rounded-xl shadow-sm"
      }`}
    >
      {/* Column Header */}
      <div className="mb-5">
        <p className="text-xs uppercase tracking-wider text-gray-500 font-semibold">
          {data.header}
        </p>
        <h2 className="text-xl md:text-2xl font-bold mt-1 text-gray-900">
          {data.candidateName}
        </h2>
        <p className="text-sm text-gray-600">{data.candidateRole}</p>
      </div>

      {/* Vote share big number */}
      <div className="mb-4 p-3 rounded-lg bg-white/80 shadow-inner">
        <div className="text-4xl font-extrabold tracking-tight">
          {data.voteShare}
        </div>
        <div className="text-sm text-gray-500 mt-1">
          Vote share — {data.voteCount} votes
        </div>
        {data.projected && (
          <span className="inline-block mt-1 text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full font-medium">
            Projected to advance
          </span>
        )}
      </div>

      {/* Votes still to count */}
      <div className="mb-5 text-sm text-gray-500 italic">
        {data.votesStillToCount}
      </div>

      {/* Stat blocks */}
      <div className="space-y-3">
        {data.stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white rounded-lg p-3 border border-gray-200 hover:shadow transition cursor-default"
            title={stat.delta ? `Trend: ${stat.delta}` : undefined}
          >
            <div className="flex justify-between items-start">
              <span className="text-sm font-medium text-gray-700">
                {stat.label}
              </span>
              <span className="text-lg font-bold text-gray-900">
                {stat.value}
              </span>
            </div>
            {stat.sublabel && (
              <p className="text-xs text-gray-400 mt-1">{stat.sublabel}</p>
            )}
            {stat.delta && (
              <div className="mt-1.5 flex items-center gap-1">
                <span
                  className={`inline-block w-2 h-2 rounded-full ${
                    stat.delta === "narrowing"
                      ? "bg-yellow-400"
                      : stat.delta === "tightening"
                      ? "bg-orange-400"
                      : stat.delta === "rising"
                      ? "bg-green-500"
                      : stat.delta === "steady"
                      ? "bg-blue-400"
                      : "bg-gray-400"
                  }`}
                />
                <span className="text-xs text-gray-500 capitalize">
                  {stat.delta}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Last update */}
      <div className="mt-5 text-xs text-gray-400">
        Updated: {data.lastUpdate}
      </div>
    </div>
  );
}
