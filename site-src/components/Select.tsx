"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { Chevron } from "./Icons";

export type Option = { value: string; label: string; hint?: string };

type Props = {
  id?: string;
  name?: string;
  label: string;
  options: Option[];
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  invalid?: boolean;
  optional?: boolean;
};

type Pos = { left: number; width: number; top?: number; bottom?: number; maxHeight: number };

export default function Select({
  id,
  name,
  label,
  options,
  value,
  onChange,
  placeholder = "Choose one",
  invalid,
  optional,
}: Props) {
  const auto = useId();
  const btnId = id ?? `sel-${auto}`;
  const listId = `${btnId}-list`;
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<Pos | null>(null);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const pathname = usePathname();
  const selected = options.find((o) => o.value === value);

  // Position the portalled listbox against the trigger using viewport coordinates,
  // so no ancestor with overflow hidden can ever clip it.
  const place = useCallback(() => {
    const r = btn.current?.getBoundingClientRect();
    if (!r) return;
    const gap = 8;
    const edge = 12;
    const wanted = Math.min(320, options.length * 46 + 14);
    const below = window.innerHeight - r.bottom - gap - edge;
    const above = r.top - gap - edge;
    const up = below < wanted && above > below;
    const maxHeight = Math.max(140, Math.min(320, up ? above : below));
    setPos(
      up
        ? { left: r.left, width: r.width, bottom: window.innerHeight - r.top + gap, maxHeight }
        : { left: r.left, width: r.width, top: r.bottom + gap, maxHeight }
    );
  }, [options.length]);

  useLayoutEffect(() => {
    if (!open) return;
    place();
    const onMove = () => place();
    window.addEventListener("scroll", onMove, true);
    window.addEventListener("resize", onMove);
    return () => {
      window.removeEventListener("scroll", onMove, true);
      window.removeEventListener("resize", onMove);
    };
  }, [open, place]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (root.current?.contains(t) || list.current?.contains(t)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  // Close on route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Keep the active option visible inside the list.
  useEffect(() => {
    if (!open) return;
    document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [open, active, listId]);

  const show = () => {
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
    setOpen(true);
  };

  const pick = (i: number) => {
    onChange(options[i].value);
    setOpen(false);
    btn.current?.focus({ preventScroll: true });
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (!open && ["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      show();
      return;
    }
    if (!open) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(options.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(options.length - 1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pick(active);
    } else if (e.key === "Escape" || e.key === "Tab") {
      setOpen(false);
    }
  };

  const listbox = open && pos && typeof document !== "undefined" && (
    createPortal(
      <ul
        ref={list}
        id={listId}
        role="listbox"
        aria-labelledby={btnId}
        style={{
          position: "fixed",
          left: pos.left,
          width: pos.width,
          top: pos.top,
          bottom: pos.bottom,
          maxHeight: pos.maxHeight,
          zIndex: 1000,
        }}
        className="overflow-auto rounded-xl border border-line bg-white p-1.5 shadow-[0_24px_48px_-18px_rgba(11,24,56,0.28)]"
      >
        {options.map((o, i) => (
          <li
            key={o.value}
            id={`${listId}-${i}`}
            role="option"
            aria-selected={o.value === value}
            onMouseEnter={() => setActive(i)}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => pick(i)}
            className={`flex cursor-pointer items-center justify-between gap-4 rounded-lg py-2.5 pl-3.5 pr-4 text-[14.5px] transition-colors ${
              i === active ? "bg-mist" : ""
            } ${o.value === value ? "font-semibold text-navy" : "text-ink"}`}
          >
            <span>{o.label}</span>
            {o.hint && <span className="text-[12.5px] font-normal text-muted tabular-nums">{o.hint}</span>}
          </li>
        ))}
      </ul>,
      document.body
    )
  );

  return (
    <div ref={root} className="relative">
      <label htmlFor={btnId} className="field-label">
        {label}
        {optional ? <span className="font-normal text-muted"> (optional)</span> : null}
      </label>
      {name && <input type="hidden" name={name} value={value} />}
      <button
        ref={btn}
        id={btnId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-invalid={invalid || undefined}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKey}
        className={`field relative flex items-center !pr-12 text-left cursor-pointer ${
          open ? "!border-navy shadow-[0_0_0_3px_rgba(16,32,64,0.08)]" : ""
        } ${invalid ? "!border-[#b91c1c]" : ""}`}
      >
        <span className={`block truncate ${selected ? "" : "text-[#94a3b8]"}`}>
          {selected ? selected.label : placeholder}
        </span>
        <Chevron
          className={`pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {listbox}
    </div>
  );
}
