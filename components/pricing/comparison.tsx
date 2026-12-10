"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export type CompareCell =
  | { kind: "included" }
  | { kind: "absent" }
  | { kind: "text"; text: string };

export type CompareColumn = {
  name: string;
  price: string;
  short: string;
  href?: string | null;
};

export type CompareGroup = {
  title: string;
  rows: { label: string; cells: CompareCell[] }[];
};

function Tick() {
  return (
    <span className="grid size-6 shrink-0 place-items-center rounded-[2px] bg-[#FFE7DD] text-[#D2552B]">
      <Check className="size-3.5" aria-hidden="true" />
    </span>
  );
}

function Cross() {
  return (
    <span
      className="grid size-6 shrink-0 place-items-center rounded-[2px] border border-[#E3D3C9] bg-white text-[#6B615B]"
      aria-label="Not included"
    >
      <X className="size-3.5" aria-hidden="true" />
    </span>
  );
}

function Cell({ cell }: { cell: CompareCell }) {
  if (cell.kind === "included") return <Tick />;
  if (cell.kind === "text") {
    return <span className="font-heading text-sm font-semibold">{cell.text}</span>;
  }
  return <span className="h-0.5 w-3.5 bg-[#E3D3C9]" aria-label="Not included" />;
}

export function PackageComparison({
  columns,
  groups,
}: {
  columns: CompareColumn[];
  groups: CompareGroup[];
}) {
  const [selected, setSelected] = useState(Math.max(columns.length - 1, 0));
  if (columns.length < 2 || groups.length === 0) return null;

  return (
    <div>
      <div className="hidden overflow-x-auto rounded-[2px] border border-[#F0E2D9] lg:block">
        <table
          className="w-full border-collapse text-left"
          style={{ minWidth: Math.max(720, 240 + columns.length * 190) }}
        >
          <thead>
            <tr className="bg-[#1F1A17] text-[#FFF6F1]">
              <th className="sticky left-0 z-10 bg-[#1F1A17] px-6 py-5 font-heading text-sm font-semibold text-[#B8ADA6]">
                Feature
              </th>
              {columns.map((column) => (
                <th key={column.name} className="border-l border-[#FFF6F1]/10 px-4 py-5 align-top">
                  {column.href ? (
                    <Link href={column.href} className="font-heading text-[15px] font-bold underline-offset-4 hover:text-[#FA7D54] hover:underline">
                      {column.name}
                    </Link>
                  ) : (
                    <span className="font-heading text-[15px] font-bold">{column.name}</span>
                  )}
                  <span className="mt-1 block text-[13px] font-semibold text-[#FA7D54]">{column.price}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {groups.map((group) => (
              <GroupRows key={group.title || group.rows[0]?.label} group={group} span={columns.length + 1} />
            ))}
          </tbody>
        </table>
      </div>

      <div className="lg:hidden">
        <div
          className="grid gap-1 rounded-[2px] border border-[#F0E2D9] bg-white p-1"
          style={{ gridTemplateColumns: `repeat(${Math.min(columns.length, 4)}, minmax(0, 1fr))` }}
        >
          {columns.map((column, index) => {
            const active = index === selected;
            return (
              <Button
                key={column.name}
                type="button"
                variant={active ? "charcoal" : "ghost"}
                onClick={() => setSelected(index)}
                aria-pressed={active}
                className="h-auto min-h-12 w-full flex-col gap-0.5 whitespace-normal px-1"
              >
                <span className="text-xs leading-tight">{column.short}</span>
                <span className="text-[11px] font-medium normal-case opacity-75">{column.price.replace(/^From /, "")}</span>
              </Button>
            );
          })}
        </div>
        <div className="mt-3 overflow-hidden rounded-[2px] border border-[#F0E2D9] bg-white">
          {groups.map((group) => (
            <div key={group.title || group.rows[0]?.label}>
              {group.title ? (
                <div className="border-t border-[#F0E2D9] bg-[#FFF6F1] px-4 py-3 font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-[#1A1A1A] first:border-t-0">
                  {group.title}
                </div>
              ) : null}
              {group.rows.map((row) => {
                const cell = row.cells[selected];
                const missing = cell?.kind === "absent";
                return (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-3 border-t border-[#F5EDE8] px-4 py-3"
                  >
                    <span
                      className={`text-sm leading-snug ${missing ? "text-[#6B615B] line-through" : "text-[#1A1614]"}`}
                    >
                      {row.label}
                    </span>
                    {cell?.kind === "included" ? <Tick /> : null}
                    {cell?.kind === "text" ? (
                      <span className="text-right font-heading text-[13px] font-bold">{cell.text}</span>
                    ) : null}
                    {missing ? <Cross /> : null}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function GroupRows({ group, span }: { group: CompareGroup; span: number }) {
  return (
    <>
      {group.title ? (
        <tr className="border-t border-[#F0E2D9] bg-[#FFF6F1]">
          <th
            colSpan={span}
            className="sticky left-0 bg-[#FFF6F1] px-6 py-3.5 text-left font-heading text-xs font-bold uppercase tracking-[0.12em] text-[#1A1A1A]"
          >
            {group.title}
          </th>
        </tr>
      ) : null}
      {group.rows.map((row) => (
        <tr key={row.label} className="group border-t border-[#F5EDE8]">
          <th className="sticky left-0 z-10 border-r border-[#F5EDE8] bg-white px-6 py-3.5 text-left text-[15px] font-medium group-hover:bg-[#FFFAF7]">
            {row.label}
          </th>
          {row.cells.map((cell, index) => (
            <td key={`${row.label}-${index}`} className="border-l border-[#F5EDE8] px-4 py-3.5 group-hover:bg-[#FFFAF7]">
              <Cell cell={cell} />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}
