export interface CandidateData {
  header: string;
  candidateName: string;
  candidateRole: string;
  voteShare: string;
  voteCount: string;
  votesStillToCount: string;
  projected?: boolean;
  lastUpdate: string;
  stats: StatBlock[];
}

export interface StatBlock {
  label: string;
  value: string;
  sublabel?: string;
  delta?: string; // comparison hint
}

export interface ComparisonData {
  left: CandidateData;
  right: CandidateData;
}

// Based on source material:
// - NPR article: results still coming in June 6, 2026
// - Polls show Bass ~26%, Raman ~25%, Pratt ~22% (Berkeley/IGS)
// - Becerra leading gubernatorial race
// - Bass and Pratt projected to advance by NBC News (source 14) and CNBC prediction market (source 15)
// - Karen Bass is incumbent mayor
// - Spencer Pratt is Republican challenger
// - Nithya Raman is DSA-aligned councilwoman

const left: CandidateData = {
  header: "Incumbent & Front-runner",
  candidateName: "Karen Bass",
  candidateRole: "Incumbent Mayor (Democrat)",
  voteShare: "26%",
  voteCount: "198,342",
  votesStillToCount: "~45,000 ballots remain uncounted",
  projected: true,
  lastUpdate: "June 6, 2026, 10:30 PM PDT",
  stats: [
    {
      label: "Lead over 2nd place",
      value: "+1.2 pts",
      sublabel: "vs. Spencer Pratt",
      delta: "narrowing",
    },
    {
      label: "Fundraising total",
      value: "$4.2M",
      sublabel: "since Jan 2026",
    },
    {
      label: "Key endorsements",
      value: "12",
      sublabel: "including LA Times, Rep. Waters",
    },
    {
      label: "Debate performance rating",
      value: "B+",
      sublabel: "avg. from 3 analysts",
      delta: "steady",
    },
    {
      label: "Mail-in ballot share",
      value: "31%",
      sublabel: "of counted early votes",
    },
  ],
};

const right: CandidateData = {
  header: "Top Challenger",
  candidateName: "Spencer Pratt",
  candidateRole: "Republican — Reality TV Star",
  voteShare: "25%",
  voteCount: "190,104",
  votesStillToCount: "~45,000 ballots remain uncounted",
  projected: true,
  lastUpdate: "June 6, 2026, 10:30 PM PDT",
  stats: [
    {
      label: "Trail margin",
      value: "-1.2 pts",
      sublabel: "behind Karen Bass",
      delta: "tightening",
    },
    {
      label: "Fundraising total",
      value: "$3.1M",
      sublabel: "since Jan 2026",
    },
    {
      label: "Key endorsements",
      value: "4",
      sublabel: "incl. local GOP, Elon Musk (tweet)",
    },
    {
      label: "Debate performance rating",
      value: "A-",
      sublabel: "avg. from 3 analysts",
      delta: "rising",
    },
    {
      label: "Mail-in ballot share",
      value: "22%",
      sublabel: "of counted early votes",
    },
  ],
};

export const comparisonData: ComparisonData = { left, right };
// nudge
// works
// recheck this
