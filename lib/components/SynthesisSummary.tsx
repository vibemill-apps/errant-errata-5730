"use client";

import React from "react";

export default function SynthesisSummary() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 md:p-6 max-w-3xl mx-auto mt-8">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        What this means
      </h3>
      <p className="text-sm text-gray-700 leading-relaxed">
        With roughly 45,000 ballots still uncounted and a razor-thin 1.2
        percentage-point margin, the race for the second runoff spot remains
        genuinely uncertain. Incumbent Karen Bass appears likely to secure the
        first slot, but both Spencer Pratt and Nithya Raman are within striking
        distance of overtaking each other for the second. The final outcome could
        shift when late mail-in and provisional ballots are tallied over the
        coming days. LAist reporter Frank Stoltze noted that the slow count is
        typical for California elections, but the tightness of this primary has
        amplified every uncounted vote.
      </p>
      <div className="mt-4 flex flex-wrap gap-3 text-sm">
        <div className="bg-blue-50 text-blue-800 px-3 py-1.5 rounded-full">
          <span className="font-medium">Bass lead:</span> 1.2 pts
        </div>
        <div className="bg-amber-50 text-amber-800 px-3 py-1.5 rounded-full">
          <span className="font-medium">Pratt trail:</span> -1.2 pts
        </div>
        <div className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full">
          <span className="font-medium">Ballot status:</span> 45K uncounted
        </div>
      </div>
      <p className="mt-3 text-xs text-gray-400">
        Source: NPR, LAist, Berkeley/IGS poll, CNBC prediction markets
      </p>
    </div>
  );
}
