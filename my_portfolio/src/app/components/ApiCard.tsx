"use client";

import { motion } from "framer-motion";

type Kind = "key" | "str" | "lit" | "punc";
type Token = [text: string, kind: Kind];

const color: Record<Kind, string> = {
  key: "text-[#93b4ff]",
  str: "text-[#a5e3bf]",
  lit: "text-[#f5c38a]",
  punc: "text-white/40",
};

const field = (key: string, value: Token[], last = false): Token[] => [
  ["  ", "punc"],
  [`"${key}"`, "key"],
  [": ", "punc"],
  ...value,
  ...(last ? [] : ([[",", "punc"]] as Token[])),
];
const str = (s: string): Token => [`"${s}"`, "str"];
const list = (items: string[]): Token[] => [
  ["[", "punc"],
  ...items.flatMap((s, i): Token[] => (i === 0 ? [str(s)] : [[", ", "punc"], str(s)])),
  ["]", "punc"],
];

const lines: Token[][] = [
  [["{", "punc"]],
  field("name", [str("Levi Mickelson")]),
  field("role", [str("Senior Full-Stack Developer")]),
  field("location", [str("Westport, CT")]),
  field("focus", list(["payments", "integrations", "APIs"])),
  field("stack", list(["TypeScript", "Node.js", ".NET"])),
  field("athletes_served", [["75000", "lit"]]),
  field("open_to_roles", [["true", "lit"]], true),
  [["}", "punc"]],
];

const line = {
  hidden: { opacity: 0, x: -8 },
  show: { opacity: 1, x: 0, transition: { duration: 0.35 } },
};

/** Decorative "API response" card for the hero; streams its lines in on load. */
export function ApiCard() {
  return (
    <div className="relative" aria-label="Profile summary formatted as an API response">
      <div
        aria-hidden
        className="absolute -inset-px rounded-2xl bg-gradient-to-br from-accent/70 via-transparent to-accent-2/70 opacity-80 blur-[2px]"
      />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1016] shadow-2xl shadow-accent/20">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 font-mono text-[11px]">
          <div className="flex min-w-0 items-center gap-2">
            <span className="rounded bg-emerald-400/15 px-1.5 py-0.5 font-semibold text-emerald-300">
              GET
            </span>
            <span className="truncate text-white/70">/v1/engineers/levi-mickelson</span>
          </div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex shrink-0 items-center gap-1.5 text-white/50"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            200 OK · 38ms
          </motion.span>
        </div>
        <motion.code
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: 0.9 } } }}
          className="block overflow-x-auto whitespace-pre px-5 py-4 font-mono text-[11.5px] leading-6 sm:text-[12.5px]"
        >
          {lines.map((tokens, i) => (
            <motion.span key={i} variants={line} className="block">
              {tokens.map(([text, kind], j) => (
                <span key={j} className={color[kind]}>
                  {text}
                </span>
              ))}
            </motion.span>
          ))}
          <motion.span variants={line} className="block">
            <span className="inline-block h-3.5 w-[7px] translate-y-0.5 animate-caret bg-white/60" />
          </motion.span>
        </motion.code>
      </div>
    </div>
  );
}
