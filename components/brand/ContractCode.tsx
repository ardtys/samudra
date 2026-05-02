"use client";

import clsx from "clsx";

type Line = {
  sp?: string;
  kw?: string;
  t?: string;
  n?: string;
  v?: string;
  soft?: string;
  close?: string;
  c?: string;
  rest?: string;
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
          { kw: "contract", rest: " ContainerTwin {" },
          { sp: "  ", kw: "struct", rest: " eBL {" },
          { sp: "    ", t: "uint256", n: " tokenId", v: "; " },
          { sp: "    ", t: "address", n: " shipper", v: "; " },
          { sp: "    ", t: "address", n: " consignee", v: "; " },
          { sp: "    ", t: "uint96", n: " declaredValue", v: "; " },
          { sp: "    ", t: "int8", n: " tempMin", v: "; " },
          { sp: "    ", t: "int8", n: " tempMax", v: "; " },
          { sp: "    ", t: "bytes32", n: " sealId", v: "; " },
          { sp: "  ", rest: "}" },
          { sp: "" },
          {
            sp: "  ",
            kw: "function",
            rest: " attestTelemetry(",
            soft: "Reading r",
            close: ")",
          },
          { sp: "    ", c: "// 5Hz on anomaly · 1Hz nominal" },
          { sp: "    ", kw: "external", rest: " { /* ... */ }" },
          { rest: "}" },
        ]
      : [
          { c: "// Cascade detector: 3 corroborating signals" },
          { kw: "if", rest: " (route.deviated && temp.exceeded" },
          { sp: "    ", kw: "&& ", rest: "seal.broken) {" },
          { sp: "  ", kw: "emit", rest: " TamperConfirmed(0.997);" },
          { sp: "  ", n: "insurance", rest: ".executePayout();" },
          { sp: "  ", n: "port", rest: ".blockAcceptance();" },
          { sp: "  ", n: "consignee", rest: ".alertOnChain();" },
          { rest: "}" },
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
        <span className="font-mono text-[10px] uppercase tracking-label font-medium text-fg-inverse/60">
          {variant === "ebl"
            ? "ContainerTwin.sol · eBL"
            : "ContainerTwin.sol · Cascade"}
        </span>
      </div>
      <pre className="overflow-x-auto px-5 py-4 font-mono text-[12px] leading-[1.7] text-fg-inverse/85">
        {lines.map((l, i) => (
          <div key={i} className="whitespace-pre">
            <span className="text-fg-inverse/30 select-none mr-3">
              {(i + 1).toString().padStart(2, "0")}
            </span>
            {l.sp ? <span>{l.sp}</span> : null}
            {l.c ? (
              <span className="text-fg-inverse/40 italic">{l.c}</span>
            ) : null}
            {l.kw ? <span className="text-warning">{l.kw}</span> : null}
            {l.t ? <span className="text-ocean">{l.t}</span> : null}
            {l.n ? <span className="text-fg-inverse">{l.n}</span> : null}
            {l.v ? <span className="text-fg-inverse/60">{l.v}</span> : null}
            {l.soft ? (
              <span className="text-fg-inverse/70">{l.soft}</span>
            ) : null}
            {l.rest ? <span>{l.rest}</span> : null}
            {l.close ? <span>{l.close}</span> : null}
          </div>
        ))}
      </pre>
    </div>
  );
}
