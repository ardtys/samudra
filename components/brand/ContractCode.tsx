"use client";

import clsx from "clsx";

// Each token in a line is a tuple: [kind, text]. The renderer maps kinds to
// colour classes. This avoids the older single-property-per-line shape that
// broke whenever a struct field needed both `: ` and `,` punctuation.
type Token =
  | [kind: "kw", text: string]
  | [kind: "attr", text: string]
  | [kind: "t", text: string]
  | [kind: "n", text: string]
  | [kind: "v", text: string] // punctuation / dim text
  | [kind: "soft", text: string]
  | [kind: "c", text: string] // comment, italic
  | [kind: "x", text: string]; // raw / structural

type Line = Token[];

const TOKEN_CLASS: Record<Token[0], string> = {
  kw: "text-warning",
  attr: "text-saffron",
  t: "text-ocean",
  n: "text-fg-inverse",
  v: "text-fg-inverse/60",
  soft: "text-fg-inverse/70",
  c: "text-fg-inverse/40 italic",
  x: "",
};

export function ContractCode({
  className,
  variant = "ebl",
}: {
  className?: string;
  variant?: "ebl" | "anomaly";
}) {
  const lines: Line[] =
    variant === "ebl"
      ? [
          [["kw", "use"], ["x", " anchor_lang::prelude::*;"]],
          [],
          [["attr", "#[account]"]],
          [["kw", "pub struct"], ["x", " EBL {"]],
          [["x", "  "], ["kw", "pub"], ["n", " token_mint"], ["v", ":      "], ["t", "Pubkey"], ["v", ","]],
          [["x", "  "], ["kw", "pub"], ["n", " shipper"], ["v", ":         "], ["t", "Pubkey"], ["v", ","]],
          [["x", "  "], ["kw", "pub"], ["n", " consignee"], ["v", ":       "], ["t", "Pubkey"], ["v", ","]],
          [["x", "  "], ["kw", "pub"], ["n", " declared_value"], ["v", ":  "], ["t", "u64"], ["v", ",  "], ["c", "// USDC, 6 dec"]],
          [["x", "  "], ["kw", "pub"], ["n", " temp_min"], ["v", ":        "], ["t", "i8"], ["v", ","]],
          [["x", "  "], ["kw", "pub"], ["n", " temp_max"], ["v", ":        "], ["t", "i8"], ["v", ","]],
          [["x", "  "], ["kw", "pub"], ["n", " seal_id"], ["v", ":         ["], ["t", "u8"], ["v", "; 32],"]],
          [["x", "  "], ["kw", "pub"], ["n", " lifecycle"], ["v", ":       "], ["t", "LifecycleState"], ["v", ","]],
          [["x", "}"]],
          [],
          [["x", "  "], ["c", "// 1 Hz nominal · 5 Hz on anomaly"]],
          [["kw", "pub fn"], ["n", " attest_telemetry"], ["v", "(ctx, r: "], ["soft", "Reading"], ["v", ") -> Result<()> { … }"]],
        ]
      : [
          [["c", "// Cascade detector — 3 corroborating signals"]],
          [["kw", "if"], ["x", " a.route_deviated && a.temp_exceeded"]],
          [["x", "    "], ["kw", "&& "], ["x", "a.seal_broken {"]],
          [["x", "  "], ["kw", "emit!"], ["x", "(TamperConfirmed { mint, confidence_bps: 9970 });"]],
          [["x", "  "], ["n", "insurer"], ["x", "::cpi::execute_payout(ctx)?;"]],
          [["x", "  "], ["n", "port"], ["x", "::cpi::block_acceptance(ctx)?;"]],
          [["x", "  "], ["n", "consignee"], ["x", "::cpi::alert_on_chain(ctx)?;"]],
          [["x", "}"]],
        ];

  return (
    <div
      className={clsx(
        "overflow-hidden rounded-[12px] border border-border bg-bg-dark text-fg-inverse elevation",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-fg-inverse/10 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="block size-1.5 rounded-full bg-fg-inverse/30" />
          <span className="block size-1.5 rounded-full bg-fg-inverse/30" />
          <span className="block size-1.5 rounded-full bg-fg-inverse/30" />
        </div>
        <a
          href="/Samudra.rs"
          target="_blank"
          rel="noreferrer noopener"
          className="font-mono text-[10px] uppercase tracking-label font-medium text-fg-inverse/60 transition-colors hover:text-fg-inverse"
        >
          {variant === "ebl" ? "Samudra.rs · eBL" : "Samudra.rs · Cascade"}
          <span className="ml-1 text-fg-inverse/40">↗</span>
        </a>
      </div>
      <pre className="overflow-x-auto px-5 py-4 font-mono text-[12px] leading-[1.7] text-fg-inverse/85">
        {lines.map((tokens, i) => (
          <div key={i} className="whitespace-pre">
            <span className="text-fg-inverse/30 select-none mr-3">
              {(i + 1).toString().padStart(2, "0")}
            </span>
            {tokens.length === 0 ? (
              <span> </span>
            ) : (
              tokens.map(([kind, text], j) => (
                <span key={j} className={TOKEN_CLASS[kind]}>
                  {text}
                </span>
              ))
            )}
          </div>
        ))}
      </pre>
    </div>
  );
}
