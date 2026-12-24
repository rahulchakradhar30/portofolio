"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Eraser,
  Highlighter,
  Italic,
  List,
  ListOrdered,
  Redo2,
  Strikethrough,
  Underline,
  Undo2,
} from "lucide-react";

interface RichTextEditorProps {
  label?: string;
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

const FONT_FAMILIES = [
  { label: "Default", value: "Plus Jakarta Sans, system-ui, sans-serif" },
  { label: "Display (Grotesk)", value: "Space Grotesk, system-ui, sans-serif" },
  { label: "Editorial Serif", value: "Georgia, serif" },
  { label: "Monospace", value: "ui-monospace, SFMono-Regular, monospace" },
];

const FONT_SIZES = [
  { label: "Small", value: "2" },
  { label: "Normal", value: "3" },
  { label: "Large", value: "4" },
  { label: "Heading", value: "5" },
  { label: "Hero", value: "6" },
];

const TEXT_COLORS = [
  { label: "Ink Black", value: "#101010" },
  { label: "Ocean Blue", value: "#2457FF" },
  { label: "Pop Red", value: "#FF3535" },
  { label: "Sea Teal", value: "#0CA678" },
  { label: "Muted Slate", value: "#5A6270" },
];

const OCEAN_HIGHLIGHTERS = [
  { label: "Sunshine", value: "#FFD83D" },
  { label: "Tide Blue", value: "#DBE6FF" },
  { label: "Seafoam", value: "#C6F6E7" },
  { label: "Coral Reef", value: "#FFD6D6" },
  { label: "Clear", value: "transparent" },
];

/**
 * Microsoft Word–style Rich Text Editor crafted strictly for Ocean / White Pop Art UI.
 * Supports bold, italic, underline, strikethrough, font family, font size, text color,
 * Ocean UI highlighters, bullet & numbered lists, alignment, undo/redo, and clear format.
 */
export default function RichTextEditor({
  label = "Detailed Description (Case Study Notes)",
  value,
  onChange,
  placeholder = "Write your full project story — select text to bold, italicize, highlight, change font, or add bullet points...",
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [showHighlightMenu, setShowHighlightMenu] = useState(false);
  const [showColorMenu, setShowColorMenu] = useState(false);
  const lastExternalValue = useRef<string>("");

  // Sync external value (e.g., when opening a different project for editing)
  useEffect(() => {
    const el = editorRef.current;
    if (!el) return;
    if (value !== lastExternalValue.current && el.innerHTML !== value) {
      el.innerHTML = value || "";
      lastExternalValue.current = value || "";
    }
  }, [value]);

  const emitChange = () => {
    const el = editorRef.current;
    if (!el) return;
    const html = el.innerHTML;
    lastExternalValue.current = html;
    onChange(html);
  };

  const runCmd = (command: string, val?: string) => {
    editorRef.current?.focus();
    document.execCommand("styleWithCSS", false, "true");
    document.execCommand(command, false, val);
    emitChange();
  };

  const applyHighlight = (color: string) => {
    editorRef.current?.focus();
    document.execCommand("styleWithCSS", false, "true");
    const ok = document.execCommand("hiliteColor", false, color);
    if (!ok) document.execCommand("backColor", false, color);
    setShowHighlightMenu(false);
    emitChange();
  };

  const btnCls =
    "flex h-8 w-8 items-center justify-center border border-[#101010]/25 bg-[#FFFFFF] text-[#101010] hover:bg-[#FFD83D] hover:border-[#101010] transition-colors cursor-pointer";

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-xs font-black uppercase tracking-[0.16em] text-[#101010]">
          {label}
        </label>
        <span className="inline-flex items-center gap-1.5 border border-[#101010] bg-[#DBE6FF] px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.14em] text-[#101010]">
          Ocean UI Rich Text
        </span>
      </div>

      <div className="border-2 border-[#101010] bg-[#FFFFFF] shadow-[4px_4px_0px_#2457FF]">
        {/* Word-style Formatting Toolbar */}
        <div className="flex flex-wrap items-center gap-1.5 border-b-2 border-[#101010] bg-[#F3F3F3] p-2">
          {/* Font Family */}
          <select
            aria-label="Font family"
            defaultValue={FONT_FAMILIES[0].value}
            onChange={(e) => runCmd("fontName", e.target.value)}
            className="h-8 border-2 border-[#101010] bg-[#FFFFFF] px-2 text-[11px] font-bold text-[#101010] cursor-pointer"
          >
            {FONT_FAMILIES.map((f) => (
              <option key={f.label} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>

          {/* Font Size */}
          <select
            aria-label="Font size"
            defaultValue="3"
            onChange={(e) => runCmd("fontSize", e.target.value)}
            className="h-8 border-2 border-[#101010] bg-[#FFFFFF] px-2 text-[11px] font-bold text-[#101010] cursor-pointer"
          >
            {FONT_SIZES.map((s) => (
              <option key={s.label} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>

          <span className="mx-0.5 h-5 w-[1.5px] bg-[#101010]/20" />

          {/* Text Emphasis */}
          <button
            type="button"
            title="Bold"
            onMouseDown={(e) => {
              e.preventDefault();
              runCmd("bold");
            }}
            className={btnCls}
          >
            <Bold className="h-3.5 w-3.5" strokeWidth={2.8} />
          </button>
          <button
            type="button"
            title="Italic"
            onMouseDown={(e) => {
              e.preventDefault();
              runCmd("italic");
            }}
            className={btnCls}
          >
            <Italic className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            title="Underline"
            onMouseDown={(e) => {
              e.preventDefault();
              runCmd("underline");
            }}
            className={btnCls}
          >
            <Underline className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            title="Strikethrough"
            onMouseDown={(e) => {
              e.preventDefault();
              runCmd("strikeThrough");
            }}
            className={btnCls}
          >
            <Strikethrough className="h-3.5 w-3.5" />
          </button>

          <span className="mx-0.5 h-5 w-[1.5px] bg-[#101010]/20" />

          {/* Text Color Picker */}
          <div className="relative">
            <button
              type="button"
              title="Text Color"
              onMouseDown={(e) => {
                e.preventDefault();
                setShowColorMenu((v) => !v);
                setShowHighlightMenu(false);
              }}
              className="flex h-8 items-center gap-1 border border-[#101010]/25 bg-[#FFFFFF] px-2 text-[11px] font-black text-[#101010] hover:bg-[#FFD83D] hover:border-[#101010] transition-colors cursor-pointer"
            >
              <span className="border-b-2 border-[#2457FF] leading-none">A</span>
            </button>
            {showColorMenu && (
              <div className="absolute left-0 top-9 z-30 flex gap-1.5 border-2 border-[#101010] bg-[#FFFFFF] p-2 shadow-[4px_4px_0px_#101010]">
                {TEXT_COLORS.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    title={c.label}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      runCmd("foreColor", c.value);
                      setShowColorMenu(false);
                    }}
                    style={{ backgroundColor: c.value }}
                    className="h-6 w-6 border-2 border-[#101010] cursor-pointer hover:scale-110 transition-transform"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Ocean UI Highlighter Picker */}
          <div className="relative">
            <button
              type="button"
              title="Ocean Highlighter"
              onMouseDown={(e) => {
                e.preventDefault();
                setShowHighlightMenu((v) => !v);
                setShowColorMenu(false);
              }}
              className="flex h-8 items-center gap-1 border border-[#101010]/25 bg-[#FFD83D] px-2 text-[10px] font-black uppercase tracking-[0.08em] text-[#101010] hover:bg-[#2457FF] hover:text-[#FFFFFF] hover:border-[#101010] transition-colors cursor-pointer"
            >
              <Highlighter className="h-3.5 w-3.5" />
            </button>
            {showHighlightMenu && (
              <div className="absolute left-0 top-9 z-30 flex flex-col gap-1 border-2 border-[#101010] bg-[#FFFFFF] p-2 shadow-[4px_4px_0px_#101010] min-w-[136px]">
                <span className="text-[9px] font-black uppercase tracking-[0.14em] text-[#101010]/60 px-1">
                  Highlight Color
                </span>
                {OCEAN_HIGHLIGHTERS.map((h) => (
                  <button
                    key={h.label}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      applyHighlight(h.value);
                    }}
                    className="flex items-center gap-2 px-1.5 py-1 text-[11px] font-bold text-[#101010] hover:bg-[#F3F3F3] cursor-pointer text-left"
                  >
                    <span
                      style={{ backgroundColor: h.value }}
                      className="h-4 w-6 border border-[#101010] shrink-0"
                    />
                    <span>{h.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <span className="mx-0.5 h-5 w-[1.5px] bg-[#101010]/20" />

          {/* Lists */}
          <button
            type="button"
            title="Bullet List"
            onMouseDown={(e) => {
              e.preventDefault();
              runCmd("insertUnorderedList");
            }}
            className={btnCls}
          >
            <List className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            title="Numbered List"
            onMouseDown={(e) => {
              e.preventDefault();
              runCmd("insertOrderedList");
            }}
            className={btnCls}
          >
            <ListOrdered className="h-3.5 w-3.5" />
          </button>

          <span className="mx-0.5 h-5 w-[1.5px] bg-[#101010]/20" />

          {/* Alignment */}
          <button
            type="button"
            title="Align Left"
            onMouseDown={(e) => {
              e.preventDefault();
              runCmd("justifyLeft");
            }}
            className={btnCls}
          >
            <AlignLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            title="Align Center"
            onMouseDown={(e) => {
              e.preventDefault();
              runCmd("justifyCenter");
            }}
            className={btnCls}
          >
            <AlignCenter className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            title="Align Right"
            onMouseDown={(e) => {
              e.preventDefault();
              runCmd("justifyRight");
            }}
            className={btnCls}
          >
            <AlignRight className="h-3.5 w-3.5" />
          </button>

          <span className="mx-0.5 h-5 w-[1.5px] bg-[#101010]/20" />

          {/* History & Clear */}
          <button
            type="button"
            title="Undo"
            onMouseDown={(e) => {
              e.preventDefault();
              runCmd("undo");
            }}
            className={btnCls}
          >
            <Undo2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            title="Redo"
            onMouseDown={(e) => {
              e.preventDefault();
              runCmd("redo");
            }}
            className={btnCls}
          >
            <Redo2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            title="Clear Formatting"
            onMouseDown={(e) => {
              e.preventDefault();
              runCmd("removeFormat");
            }}
            className={btnCls}
          >
            <Eraser className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Editable Canvas */}
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={emitChange}
          onBlur={emitChange}
          data-placeholder={placeholder}
          className="pop-rich-content min-h-[190px] w-full px-4 py-3.5 text-sm leading-relaxed text-[#101010] focus:outline-none empty:before:content-[attr(data-placeholder)] empty:before:text-[#101010]/35"
        />
      </div>
      <p className="text-[11px] text-[#101010]/55">
        Tip: Select any text above and use the toolbar to bold, highlight, change font/size, or insert bullet &amp; numbered lists. Rendered with Ocean UI styling in Theme 3 only.
      </p>
    </div>
  );
}
